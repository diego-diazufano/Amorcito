# AGENTS.md — Amorcito

## Objetivo
Mantener y mejorar una web-regalo romántica para la pareja del usuario. Debe sentirse como un álbum scrapbook personal, elaborado y cálido.

## Restricciones técnicas
- HTML5, CSS3 y JavaScript vanilla; JSON para datos.
- Sin frameworks, backend ni dependencias innecesarias.
- Una única página vertical `index.html`, navegable mediante scroll.
- Prioridad mobile-first; acceso previsto mediante QR.
- No añadir música automática. No inventar canciones, fechas, experiencias ni contenido de la sorpresa.

## Orden obligatorio
1. Bienvenida.
2. Nuestra historia (contador y línea temporal).
3. Nuestros recuerdos (fotografías y vídeo).
4. Carta para ti (y referencia musical opcional).
5. Razones por las que te quiero.
6. Quiz.
7. Sorpresa final.

El quiz debe ir inmediatamente antes de la sorpresa y desbloquearla al conseguir al menos el 80% de respuestas correctas.

## Datos confirmados
- Inicio de la relación: 7 de junio de 2026.
- Primera cita: jugar a los bolos.
- Apodo: «amor».
- Canción significativa: «Yo te esperaré».
- Comida favorita compartida: comida china.
- Plan favorito: hacer cualquier cosa mientras estén juntos.

No cambiar estos datos. Si falta información, dejar un texto claramente editable y preguntar al usuario antes de inventarla.

## Dirección visual
- Estética scrapbook/álbum romántico: papeles, Polaroids, cinta washi, sellos, anotaciones manuscritas y composiciones variadas.
- Paleta: crema `#F7EEE5`, rosa empolvado, burdeos `#9D5366`, dorado suave y marrón cálido.
- Tipografías: serif editorial para títulos, sans legible para cuerpo y manuscrita para notas.
- Evitar tarjetas genéricas repetidas. Cada sección debe tener composición propia.
- Mantener contraste, navegación por teclado, controles táctiles y respeto a `prefers-reduced-motion`.

## Calidad
- Revisar antes de editar.
- Mantener el código simple y comentado cuando aporte valor.
- Probar rutas, carga de JSON, quiz, desbloqueo, galería, vídeo y carta.
- No afirmar que una funcionalidad funciona sin probarla.
- No eliminar fotografías o contenido del usuario sin permiso.
