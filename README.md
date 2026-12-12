# Danebo Labs — website

Source of [danebo.ai](https://danebo.ai), the bilingual site of Danebo Labs:
software engineering and applied AI. The same site is served at
`labs.danebo.ai` and `www.danebo.ai`.

| Path | Content |
|---|---|
| `index.html` | Spanish site |
| `en/index.html` | English site |
| `logo.png`, `logos/` | Brand logo and technology logos |

Plain HTML, CSS and JavaScript: no build step. Open `index.html` in a browser
to preview it.

## Publishing

The site is hosted in a private S3 bucket and served over HTTPS by CloudFront.

```bash
bin/publish --dry-run   # list what would change
bin/publish             # upload and invalidate the CloudFront cache
```

`bin/publish` finds the CloudFront distribution by its domain, so no
infrastructure id is stored in this repository. It never deletes files from
the bucket.

Design references and screenshots of other sites stay out of this repository
(`reference/` is git-ignored).
