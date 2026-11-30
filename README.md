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

3. `main` branch’e push edildiğinde `.github/workflows/deploy-plesk.yml` build alıp `dist/` içeriğini Plesk’e yükler.

Alternatif: Plesk **Git** özelliği ile repo’yu bağlayıp `npm ci && npm run build` + `dist` publish script’i tanımlayabilirsiniz.

## İçerik

Metinler ve projeler `src/data.ts` içindedir. Portre: `public/tarik-onal.jpg`.
