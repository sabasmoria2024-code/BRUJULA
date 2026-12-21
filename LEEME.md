# Brújula — proyecto editable

Esta app está hecha con archivos web estándar y se puede editar en Visual Studio Code.

## Abrir el proyecto

1. Instala y abre Visual Studio Code.
2. Selecciona **Archivo → Abrir carpeta…**.
3. Elige la carpeta `brujula`.
4. Abre `index.html` para ver la estructura de la página.

## Qué puedes cambiar

- `index.html`: títulos, textos y tarjetas de la pantalla principal.
- `styles.css`: colores, tipografía, tamaños y distribución.
- `assets/portada-vintage.png`: portada de paisaje y brújula; puedes reemplazar la imagen conservando el mismo nombre.
- `app.js`: contenido de las guías, diagramas, ubicación y brújula.
- `extras.js`: búsqueda de guías, plan de salida guardado en el teléfono y lectura en voz alta.
- `manifest.webmanifest` y `sw.js`: instalación y funcionamiento sin conexión.

La app incluye guías de campo y astronomía básica. La fase lunar del inicio es una aproximación calculada en el dispositivo; para horarios precisos y videos se necesita internet. Los videos externos no se guardan ni se descargan con la app. Brújula no incorpora mapas topográficos offline; ofrece enlaces a Organic Maps (gratuita) y al catálogo oficial SINIT para descargar mapas antes de salir. El plan de salida se guarda solo en el dispositivo; compartir abre WhatsApp para que la persona revise y envíe el mensaje. El apartado «¿Estás perdido?» obtiene coordenadas GPS, permite tomar una foto del entorno (también del cielo nocturno o el horizonte) y compartirla cuando el teléfono admite compartir archivos; si no, permite adjuntar la foto manualmente. La foto no se sube por sí sola.

El contador de instalaciones usa Google Analytics solo si la persona acepta las estadísticas. Android registra el evento de instalación que comunica el navegador; iPhone registra la primera apertura desde la app agregada a la pantalla de inicio como aproximación. Consulta [Privacidad](privacidad.html). El contador representa eventos por dispositivo y plataforma, no personas únicas.

Para probar la geolocalización, la brújula y el modo sin conexión, sirve la carpeta desde `localhost` o una web segura (HTTPS). Abrir el archivo directamente puede limitar esas funciones del navegador.

Las guías son informativas. Adapta cualquier consejo a las condiciones y reglas locales.

## Instalar en el teléfono

Publica el sitio en HTTPS. Android: abre con Chrome y elige **Instalar** o menú ⋮ → **Instalar aplicación**. iPhone: abre con Safari → **Compartir** → **Agregar a pantalla de inicio**. La primera vez abre la app con internet para guardar sus guías y luego prueba modo avión. Consulta [INSTALAR-APP.md](INSTALAR-APP.md) para configurar GitHub Pages gratis.


## iPhone / iOS

Brújula se instala desde Safari como app web (PWA). Abre la dirección HTTPS, usa **Compartir → Agregar a pantalla de inicio** y luego inicia desde el nuevo icono. La pantalla instalada respeta la zona segura superior y el indicador inferior de iPhone. Esta modalidad no requiere Xcode ni publicación en App Store.
