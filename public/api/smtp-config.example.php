<?php
/**
 * Bu dosyayı smtp-config.php olarak kopyalayın ve değerleri doldurun.
 * smtp-config.php Git'e eklenmez; production'da GitHub Secrets ile üretilir.
 */
return [
    'host' => 'mail.tarikonal.com.tr',
    'port' => 587,
    'encryption' => 'tls', // tls | ssl | none
    'username' => 'admin@tarikonal.com.tr',
    'password' => 'BURAYA-MAIL-SIFRESI',
    'from' => 'admin@tarikonal.com.tr',
    'from_name' => 'Tarık Önal Portföy',
    'to' => 'tarikonal@gmail.com',
    'to_copy' => 'admin@tarikonal.com.tr',
];
