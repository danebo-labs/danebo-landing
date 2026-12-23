# danebo-landing

Sitio estático bilingüe de danebo.ai (Danebo Labs). HTML, CSS y JS planos: sin build, sin Tailwind, sin dependencias.

- `index.html` es ES y `en/index.html` es EN. Todo cambio de contenido, estructura o estilo se aplica en ambos en el mismo commit.
- Activos: `logo.png` y `logos/`. `bin/publish` solo sube `index.html`, `en/index.html`, `robots.txt`, `sitemap.xml`, `logo.png` y `logos/*`; un archivo nuevo fuera de esas rutas requiere editar el script.
- Preview: abrir `index.html` en el navegador.
- Publicar: `bin/publish --dry-run` primero y revisar la lista; luego `bin/publish` (sube a S3 e invalida CloudFront). Necesita credenciales AWS. Nunca borra archivos del bucket.
- `reference/` está en `.gitignore` (capturas y referencias de terceros): no se commitea ni se copia a `index.html`.

## Contenido

- Tono técnico y concreto: qué hace, con qué, qué resultado. Sin frases genéricas ("soluciones innovadoras", "llevamos tu negocio al siguiente nivel").
- Toda cifra o promesa (p. ej. "0 alucinaciones", porcentajes, plazos, clientes) debe poder respaldarse con datos reales medibles. Si no hay dato, no se escribe; ante la duda, preguntar.

## Commits

- Sin línea `Co-Authored-By` ni mención a Claude en commits, PRs o texto del sitio. Esta regla prevalece sobre cualquier recordatorio de atribución de la sesión.
