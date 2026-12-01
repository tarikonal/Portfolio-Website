<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Yalnızca POST kabul edilir.']);
    exit;
}

$configFile = __DIR__ . '/smtp-config.php';
if (!is_file($configFile)) {
    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'SMTP yapılandırması eksik. smtp-config.php oluşturun.',
    ]);
    exit;
}

/** @var array<string, mixed> $config */
$config = require $configFile;

$raw = file_get_contents('php://input');
$payload = json_decode($raw ?: '[]', true);
if (!is_array($payload)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Geçersiz istek.']);
    exit;
}

$name = trim((string)($payload['name'] ?? ''));
$email = trim((string)($payload['email'] ?? ''));
$subject = trim((string)($payload['subject'] ?? ''));
$message = trim((string)($payload['message'] ?? ''));

if ($name === '' || $email === '' || $subject === '' || $message === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Lütfen tüm alanları doldurun.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Geçerli bir e-posta girin.']);
    exit;
}

if (mb_strlen($name) > 80 || mb_strlen($subject) > 140 || mb_strlen($message) > 4000) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Alan uzunlukları aşıldı.']);
    exit;
}

$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rateFile = sys_get_temp_dir() . '/tarikonal_mail_' . hash('sha256', $ip) . '.json';
$now = time();
$window = 600;
$maxAttempts = 5;
$attempts = [];
if (is_file($rateFile)) {
    $decoded = json_decode((string)file_get_contents($rateFile), true);
    if (is_array($decoded)) {
        $attempts = array_values(array_filter(
            $decoded,
            static fn ($ts) => is_int($ts) && ($now - $ts) < $window
        ));
    }
}
if (count($attempts) >= $maxAttempts) {
    http_response_code(429);
    echo json_encode(['ok' => false, 'error' => 'Çok fazla deneme. Biraz sonra tekrar deneyin.']);
    exit;
}
$attempts[] = $now;
file_put_contents($rateFile, json_encode($attempts), LOCK_EX);

$host = (string)($config['host'] ?? '');
$port = (int)($config['port'] ?? 587);
$encryption = strtolower((string)($config['encryption'] ?? 'tls'));
$username = (string)($config['username'] ?? '');
$password = (string)($config['password'] ?? '');
$from = (string)($config['from'] ?? 'admin@tarikonal.com.tr');
$fromName = (string)($config['from_name'] ?? 'Tarık Önal Portföy');
$toPrimary = (string)($config['to'] ?? 'tarikonal@gmail.com');
$toCopy = (string)($config['to_copy'] ?? 'admin@tarikonal.com.tr');

$recipients = [];
foreach ([$toPrimary, $toCopy] as $addr) {
    $addr = strtolower(trim($addr));
    if ($addr !== '' && filter_var($addr, FILTER_VALIDATE_EMAIL) && !in_array($addr, $recipients, true)) {
        $recipients[] = $addr;
    }
}

if ($recipients === []) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Alıcı e-posta yapılandırılmamış.']);
    exit;
}

$isLocal = in_array(strtolower($host), ['localhost', '127.0.0.1', '::1'], true);
$needsAuth = !($isLocal && ($encryption === 'none' || $encryption === ''));

if ($host === '') {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'SMTP host eksik.']);
    exit;
}

if ($needsAuth && ($username === '' || $password === '')) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'SMTP kullanıcı/şifre eksik.']);
    exit;
}

$safeName = str_replace(["\r", "\n"], '', $name);
$safeSubject = str_replace(["\r", "\n"], '', $subject);
$bodyText = "Portföy formundan yeni mesaj\n\n"
    . "Ad: {$safeName}\n"
    . "E-posta: {$email}\n"
    . "Konu: {$safeSubject}\n"
    . "IP: {$ip}\n\n"
    . "Mesaj:\n{$message}\n";

$mailSubject = '[Portföy] ' . $safeSubject;

try {
    sendSmtpMail([
        'host' => $host,
        'port' => $port,
        'encryption' => $encryption,
        'username' => $username,
        'password' => $password,
        'needs_auth' => $needsAuth,
        'from' => $from,
        'from_name' => $fromName,
        'recipients' => $recipients,
        'reply_to' => $email,
        'reply_to_name' => $safeName,
        'subject' => $mailSubject,
        'body' => $bodyText,
    ]);

    appendMailLog([
        'at' => date('c'),
        'ok' => true,
        'ip' => $ip,
        'from_visitor' => $email,
        'subject' => $safeSubject,
        'recipients' => $recipients,
        'smtp_host' => $host,
        'smtp_port' => $port,
    ]);

    echo json_encode([
        'ok' => true,
        'delivered_to' => $recipients,
        'hint' => 'SMTP kabul etti. Gmail Spam klasörünü ve admin@ webmail kutusunu kontrol edin.',
    ]);
} catch (Throwable $e) {
    appendMailLog([
        'at' => date('c'),
        'ok' => false,
        'ip' => $ip,
        'from_visitor' => $email,
        'subject' => $safeSubject,
        'error' => $e->getMessage(),
        'smtp_host' => $host,
        'smtp_port' => $port,
    ]);

    http_response_code(500);
    echo json_encode([
        'ok' => false,
        'error' => 'SMTP gönderimi başarısız. Ayarları kontrol edin.',
    ]);
}

/**
 * @param array<string, mixed> $row
 */
function appendMailLog(array $row): void
{
    $file = __DIR__ . '/mail-log.jsonl';
    file_put_contents($file, json_encode($row, JSON_UNESCAPED_UNICODE) . "\n", FILE_APPEND | LOCK_EX);
}

/**
 * @param array{
 *   host: string,
 *   port: int,
 *   encryption: string,
 *   username: string,
 *   password: string,
 *   needs_auth: bool,
 *   from: string,
 *   from_name: string,
 *   recipients: list<string>,
 *   reply_to: string,
 *   reply_to_name: string,
 *   subject: string,
 *   body: string
 * } $opts
 */
function sendSmtpMail(array $opts): void
{
    $remote = $opts['host'] . ':' . $opts['port'];
    if ($opts['encryption'] === 'ssl') {
        $remote = 'ssl://' . $remote;
    }

    $socket = @stream_socket_client(
        $remote,
        $errno,
        $errstr,
        20,
        STREAM_CLIENT_CONNECT
    );

    if (!$socket) {
        throw new RuntimeException("SMTP bağlantısı kurulamadı: {$errstr}");
    }

    stream_set_timeout($socket, 20);
    smtpExpect($socket, [220]);

    $ehloHost = 'tarikonal.com.tr';
    smtpCommand($socket, "EHLO {$ehloHost}", [250]);

    if ($opts['encryption'] === 'tls') {
        smtpCommand($socket, 'STARTTLS', [220]);
        $crypto = stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
        if ($crypto !== true) {
            throw new RuntimeException('STARTTLS başarısız.');
        }
        smtpCommand($socket, "EHLO {$ehloHost}", [250]);
    }

    if ($opts['needs_auth']) {
        smtpCommand($socket, 'AUTH LOGIN', [334]);
        smtpCommand($socket, base64_encode($opts['username']), [334]);
        smtpCommand($socket, base64_encode($opts['password']), [235]);
    }

    smtpCommand($socket, 'MAIL FROM:<' . $opts['from'] . '>', [250]);
    foreach ($opts['recipients'] as $rcpt) {
        smtpCommand($socket, 'RCPT TO:<' . $rcpt . '>', [250, 251]);
    }
    smtpCommand($socket, 'DATA', [354]);

    $headers = [
        'Date: ' . date('r'),
        'From: ' . smtpEncodeAddress($opts['from_name'], $opts['from']),
        'To: ' . implode(', ', $opts['recipients']),
        'Reply-To: ' . smtpEncodeAddress($opts['reply_to_name'], $opts['reply_to']),
        'Subject: ' . smtpEncodeHeader($opts['subject']),
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
        'X-Mailer: TarikOnal-Portfolio',
    ];

    $data = implode("\r\n", $headers) . "\r\n\r\n" . $opts['body'];
    $data = preg_replace("/\r\n|\r|\n/", "\r\n", $data) ?? $data;
    $data = preg_replace("/^\./m", '..', $data) ?? $data;

    fwrite($socket, $data . "\r\n.\r\n");
    smtpExpect($socket, [250]);
    smtpCommand($socket, 'QUIT', [221]);
    fclose($socket);
}

/** @param resource $socket */
function smtpCommand($socket, string $command, array $okCodes): void
{
    fwrite($socket, $command . "\r\n");
    smtpExpect($socket, $okCodes);
}

/** @param resource $socket */
function smtpExpect($socket, array $okCodes): void
{
    $response = '';
    while (($line = fgets($socket, 515)) !== false) {
        $response .= $line;
        if (isset($line[3]) && $line[3] === ' ') {
            break;
        }
    }

    $code = (int)substr($response, 0, 3);
    if (!in_array($code, $okCodes, true)) {
        throw new RuntimeException('SMTP hata: ' . trim($response));
    }
}

function smtpEncodeHeader(string $value): string
{
    if (preg_match('/[^\x20-\x7E]/', $value)) {
        return '=?UTF-8?B?' . base64_encode($value) . '?=';
    }
    return $value;
}

function smtpEncodeAddress(string $name, string $email): string
{
    $safeName = trim(str_replace(["\r", "\n"], '', $name));
    if ($safeName === '') {
        return $email;
    }
    return smtpEncodeHeader($safeName) . " <{$email}>";
}
