# Instalar Brújula en el teléfono o computadora

Brújula se instala como una **app web (PWA)**; no hay que descargar un APK ni publicar en una tienda. La página debe estar publicada con **HTTPS** (GitHub Pages lo proporciona). En el primer uso, abre la app con internet para que guarde sus archivos y guías para uso sin conexión.

## Android · Chrome

1. Abre en Chrome el enlace seguro de Brújula.
2. Toca **Instalar** en el encabezado, si aparece la opción directa.
3. Si el navegador no muestra el aviso, toca **⋮ → Instalar aplicación** o **Agregar a pantalla principal** y confirma.
4. Busca el icono de Brújula en la pantalla de inicio o el menú de apps.

## iPhone · Safari

1. Abre el enlace con Safari.
2. Toca **Compartir**.
3. Desplázate y pulsa **Agregar a pantalla de inicio**.
4. Activa **Abrir como app web**, si aparece, y pulsa **Agregar**.
5. Abre Brújula desde el icono nuevo de la pantalla de inicio.

En iPhone, Safari agrega Brújula desde su menú Compartir; el botón de instalación de la app muestra estos pasos porque Safari no ofrece el mismo aviso automático que Chrome en Android.

## Computadora · Chrome o Edge

Abre el enlace en Chrome o Edge. Usa el icono **Instalar** junto a la barra de direcciones o el menú del navegador (**Instalar Brújula** / **Instalar esta página como aplicación**).

## Verificar el modo sin conexión

1. Abre Brújula con internet y espera a que el estado indique **Guías listas para uso sin conexión**.
2. Abre una guía o dos para comprobar que cargan.
3. Activa modo avión y vuelve a abrir Brújula desde el icono instalado.
4. Confirma que las guías aparezcan. Clima, videos, mapas externos y compartir ubicación requieren conexión o permisos; el GPS y la brújula dependen de las capacidades del teléfono.

## Si no aparece «Instalar»

- Comprueba que la dirección empiece con `https://`, que el manifiesto y los iconos estén publicados y que uses un navegador compatible.
- Abre y recarga el sitio con conexión. En Android, revisa el menú **⋮**; en iPhone, usa **Safari → Compartir**.
- Si ya está instalada, el botón deja de mostrarse dentro de la app.

La app no se instala al abrir `index.html` directamente desde una carpeta compartida (`file://`). Para probarla localmente usa un servidor `localhost`; para instalarla en otros teléfonos, publícala primero en HTTPS.

Consulta las instrucciones oficiales de instalación de [Chrome en Android](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid&hl=en-G), [Safari en iPhone](https://support.apple.com/en-az/guide/iphone/iphea86e5236/26/ios/26) y los [requisitos de instalación PWA](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable).

## Publicarla gratis con GitHub Pages

Brújula necesita HTTPS para poder instalarse como app. GitHub Pages ofrece HTTPS y está disponible gratis para repositorios públicos en GitHub Free; el repositorio y el sitio serán visibles para cualquiera. [Guía oficial de GitHub Pages](https://docs.github.com/en/pages/quickstart) y [HTTPS en Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

1. Descarga `brujula-editable-vscode-v25.zip` y descomprímelo. También puedes subir directamente todos los archivos de esta carpeta.
2. En GitHub, crea un repositorio **público**, por ejemplo `brujula`.
3. Sube el contenido del proyecto a la raíz del repositorio: `index.html`, `app.js`, `extras.js`, `styles.css`, `manifest.webmanifest`, `sw.js`, `LEEME.md` y la carpeta completa `assets/` (incluye `assets/icons/`). No dejes `index.html` dentro de una subcarpeta.
4. Confirma la carga con **Commit changes**.
5. Abre **Settings → Pages**. En **Build and deployment**, selecciona **Deploy from a branch**, luego `main` y `/(root)`, y pulsa **Save**. [Pasos oficiales de publicación desde una rama](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
6. Espera a que aparezca el enlace del sitio. Normalmente será `https://TU-USUARIO.github.io/brujula/`; sustituye `TU-USUARIO` por tu usuario de GitHub.
7. Abre el enlace en el teléfono e instala siguiendo Android o iPhone arriba. Cuando actualices archivos, súbelos de nuevo al mismo repositorio y conserva las rutas.

La publicación en GitHub Pages es pública. No subas información privada ni fotos de usuarios. GitHub sirve las páginas `github.io` por HTTPS automáticamente. [Detalles de HTTPS y Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).
