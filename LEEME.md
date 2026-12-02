# Menú La Troje

## Ver en VS Code
Archivo > Abrir carpeta > `la-troje-menu`. Abre `index.html` en el navegador (o usa la extensión Live Server).

## Publicar en Netlify
1. Entra a https://app.netlify.com/drop e inicia sesión.
2. Arrastra la carpeta `la-troje-menu` (descomprimida).
3. Cambia el nombre del sitio ANTES de generar el QR (en la configuración del sitio).
4. Genera el QR con esa URL final y pruébalo desde un celular antes de imprimir.

Para actualizar, sube la carpeta de nuevo como un nuevo deploy en el MISMO sitio (pestaña Deploys). La URL y el QR no cambian.

## Cambiar precios o textos
En `index.html`, busca el nombre del plato y edita el precio o la descripción.

## Cambiar una foto
Reemplaza el archivo en `img/` usando el mismo nombre.

## Vista previa al compartir por WhatsApp
En `index.html`, en `og:image`, pon la URL completa: `https://TU-SITIO.netlify.app/img/compartir.jpg`
