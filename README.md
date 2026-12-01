# Tarık Önal — Portfolio

Kişisel portföy sitesi: [tarikonal.com.tr](https://www.tarikonal.com.tr)

Vite + React + TypeScript. Statik `dist/` çıktısı Plesk üzerinde çalışır.

## Geliştirme

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Çıktı: `dist/`

## Plesk otomatik deploy (şifre sohbete yazılmaz)

1. Plesk’te FTP / SFTP hesabı oluşturun (veya mevcut hesabı kullanın).
2. GitHub repo → **Settings → Secrets and variables → Actions** içinde:

| Secret | Örnek |
| --- | --- |
| `PLESK_FTP_HOST` | `ftp.tarikonal.com.tr` veya hosting FTP host’u |
| `PLESK_FTP_USER` | FTP kullanıcı adı |
| `PLESK_FTP_PASSWORD` | FTP şifresi |
| `PLESK_FTP_PATH` | Genelde `httpdocs/` veya `httpdocs/www/` |
| `SMTP_HOST` | Örn. `mail.tarikonal.com.tr` |
| `SMTP_PORT` | Genelde `587` |
| `SMTP_ENCRYPTION` | Genelde `tls` |
| `SMTP_USER` | `admin@tarikonal.com.tr` |
| `SMTP_PASSWORD` | Mail kutusu şifresi |
| `SMTP_FROM` | `admin@tarikonal.com.tr` |
| `MAIL_TO` | Gelen kutusu, örn. `tarikonal@gmail.com` |

3. `main` branch’e push edildiğinde `.github/workflows/deploy-plesk.yml` build alıp `dist/` içeriğini Plesk’e yükler.
   İletişim formu `/api/send-mail.php` üzerinden SMTP ile mail atar; şifreler GitHub Secrets’ta tutulur.

Alternatif: Plesk **Git** özelliği ile repo’yu bağlayıp `npm ci && npm run build` + `dist` publish script’i tanımlayabilirsiniz.

## İçerik

Metinler ve projeler `src/data.ts` içindedir. Portre: `public/tarik-onal.jpg`.
