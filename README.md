# Lahinna Landing

Proyecto Next.js exportado como sitio estatico para despliegue en Hostinger.

## Desarrollo local

```bash
npm run dev
```

## Build estatico

```bash
npm run build
```

El resultado queda en `out/`.

## Deploy automatico a Hostinger (GitHub Actions)

El workflow ya esta creado en:

`/Users/laurasalazar/Desktop/Moises/.github/workflows/deploy-hostinger.yml`

Se ejecuta en cada push a `main` y despliega por FTPS.

### 1) Configura los Secrets del repositorio en GitHub

En GitHub ve a `Settings > Secrets and variables > Actions > New repository secret` y crea:

- `FTP_HOST`: host FTP de Hostinger (ejemplo `ftp.tudominio.com`)
- `FTP_USER`: usuario FTP
- `FTP_PASSWORD`: password FTP
- `FTP_PORT`: puerto FTP/FTPS (normalmente `21`)
- `FTP_SERVER_DIR`: carpeta remota, normalmente `/public_html/`

### 2) Push a main

Al hacer push a `main`, GitHub Actions:

1. Instala dependencias
2. Ejecuta lint
3. Genera build estatico (`out/`)
4. Sube el contenido a Hostinger

### 3) Verifica

En `Actions` del repositorio revisa que el job `Deploy to Hostinger` termine en verde.
