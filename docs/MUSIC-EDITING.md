# Editar catálogos

Haz una copia del progreso desde la app y del repositorio antes de editar.
- `src/data/music.json`: Luis.
- `src/data/sarahMusic.json`: Sarah.
- Cada archivo es un arreglo JSON de objetos con id (Spotify track ID de 22 caracteres), title, artist, album, year, duration (ms), audio y cover. Copia la estructura de un registro existente. Usa cadenas vacías para audio o cover ausentes. No inventes URLs ni cambies IDs existentes.
- Para quitar una canción, elimina su objeto completo y ajusta las comas. El progreso guardado no se borra, pero la canción deja de aparecer. Restaurar el mismo ID recupera su visibilidad.
- Ejecuta `node scripts/refresh-music.mjs` para validar IDs y reconstruir las coincidencias. El script usa ID o título/artista normalizados; no identifica todas las versiones alternativas. Revisa el diff de soulmates.json antes de publicar.
- Ejecuta `npm test`, `npm run build` y prueba ambas colecciones antes del push. No edites localStorage ni el archivo de alias sin una migración.
- Utiliza únicamente audio y portadas para los que tengas autorización; los fragmentos externos pueden caducar y su uso en juegos puede estar restringido.
