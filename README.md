# GökRadar — Website Discovery & SEO Resources

Repository for the technical SEO and machine-readable discovery resources associated with the GökRadar website.

**Live website:** [GökRadar](https://xn--gkradar-90a.com.tr/)

## Canonical root files

| Path | Purpose |
|---|---|
| `robots.txt` | Crawler access rules and sitemap location. |
| `sitemap.xml` | Canonical sitemap containing the public homepage. |
| `llms.txt` | Concise, machine-readable website context. |
| `llms-full.txt` | Extended website and project context. |
| `CNAME` | Custom domain configuration for GitHub Pages. |

These files are published from the repository root so they resolve at the expected site paths: `/robots.txt`, `/sitemap.xml`, `/llms.txt`, and `/llms-full.txt`.

## Sitemap policy

The website is currently represented as a single-page site. Section fragments such as `/#hizmetler` are not separate sitemap URLs, so the sitemap lists only the canonical homepage. Add a URL only when a distinct, indexable page exists.

## Content accuracy

Project descriptions, customer references, performance figures and case-study metrics must be treated as GökRadar-published claims unless independent evidence is available. Keep these files synchronized with the live website and avoid presenting self-reported figures as independently audited results.

## Developer

Maintained by [Emirhan Ayyıldız](https://github.com/emirhanayyildiz).

## License

MIT. See [LICENSE](LICENSE).
