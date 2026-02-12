# PR: Fix image onError loops and favorites behavior

Cambios incluidos:
- Evita loop infinito en handlers de imagen  usando flag y placeholders inline SVG.
- Añade lazy loading y dimensiones / a imágenes.
- Evita duplicados en favoritos y valida uso del hook fuera del Provider.
- Añadido  y  en componentes clave.

Commits relevantes:
- c2f8c0d fix(images): use inline SVG placeholders + lazy loading to prevent network retry loops
- 0c129ff fix(images): prevent onError infinite loop; improve favorites; add PropTypes and ESLint config

Prueba local:
1. npm install
2. npm run dev
3. Abrir app y comprobar consola para errores repetidos de imágenes
