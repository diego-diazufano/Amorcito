# Amorcito — nuestro álbum

Web estática hecha con HTML, CSS y JavaScript vanilla. No utiliza frameworks ni backend.

## Ejecutar en local

1. Abre esta carpeta en VS Code.
2. En la terminal ejecuta `npm install` (solo la primera vez, si no tienes `serve` instalado).
3. Ejecuta `npm start`.
4. Abre la dirección local que indique la terminal.

También puedes usar la extensión **Live Server** de VS Code y pulsar **Go Live**.

**Importante:** no abras `index.html` con doble clic (`file://`). El quiz carga sus preguntas desde `data/questions.json` y necesita un servidor local, aunque la web no tiene backend.

## Contenido

- `index.html`: estructura de la página.
- `css/style.css`: estilos y diseño responsive.
- `js/app.js`: contador, carta, galería, lightbox y quiz.
- `data/questions.json`: preguntas y respuestas del quiz.
- `assets/memories/`: fotografías utilizadas.
- `assets/video/`: vídeo de recuerdos.

## Personalizar

- Cambia textos y secciones en `index.html`.
- Edita las preguntas y el porcentaje mínimo en `data/questions.json`.
- Sustituye las fotografías de `assets/memories/` manteniendo los nombres o actualiza sus rutas en `index.html`.
- La sección final incluye un mensaje de cierre genérico; reemplázalo por el contenido de la sorpresa real cuando lo tengas decidido.

La canción «Yo te esperaré» se menciona como recuerdo, pero no se incluye audio porque no se ha proporcionado un archivo de música.
