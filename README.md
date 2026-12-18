# NaaB Clan Template

NaaB Clan website template with member list.

- [Preview](https://naabclan.ir)

Static HTML/CSS/JS template — no build step. Just open `index.html` or serve the folder with any static web server.

## Pages

| Path | Description |
| --- | --- |
| `/` (`index.html`) | Home: staff, content creators, pro players and normal members |
| `/about/` | About the clan |
| `/teams/` | Esports teams (game header images in `img/`) |
| `/apply/` | Membership application terms (Persian) and how to apply via Discord |
| `/<member>/` | One profile page per member (e.g. `mh11/`, `wexort/`) |
| `404.html` | Custom not-found page (served by Apache `ErrorDocument`) |

## Customizing

### Add or edit a member

1. Copy an existing member folder (e.g. `mh11/`) to a new folder named after the member, and update the title, meta description, canonical/OG URLs, heading, info list and social links inside `index.html`.
2. Add the member photo as `img/<member>.jpg` plus a WebP twin `img/<member>.webp` (square, 720×720 px; the pages serve WebP via `<picture>` with the JPG as fallback, displayed at 260×260).
3. Add a member card on the home page in the wanted section(s) — copy an existing `.col-sm-4` card block and point both links to the new folder.
4. Update `TOTAL MEMBERS` in the home hero if the unique member count changed.
5. Add the new URL to `sitemap.xml` and set its `<lastmod>`.

### Change social links

The clan's Discord/Instagram/YouTube/Aparat/X links appear in the sticky side bar and the footer of **every page**, plus in the home page JSON-LD (`sameAs`). Search the project for the old handles (e.g. `naabclan`, `2JjvhAk`) and replace them everywhere.

### Change the domain

Absolute URLs (`https://naabclan.ir/...`) are used in canonical tags, Open Graph/Twitter tags, JSON-LD, `robots.txt`, `sitemap.xml` and the `.htaccess` www→apex redirect. Search for `naabclan.ir` and replace with your domain. Local/internal links are relative, so the template also works from a preview folder or `localhost`.

### Fonts and images

- `fonts/trebuchet-ms/`, `fonts/Helvetica/` — Latin body fonts (declared in `css/style.css`)
- `fonts/IRANSans/woff2/` — Persian font used by the `.persian` sections on `/apply/` (Woff2 only)
- `fonts/Facon/facon.woff2` — display font for section titles
- `webfonts/` + `css/all.min.css` — full Font Awesome Free 6.7.2 (icons + webfonts)
- `img/logo.png`, `img/share.png` (1200×630 social-share image), `img/who.jpg` ("You?" apply card)

## Deployment (Apache)

The site is deployed as-is on Apache with HTTPS. `.htaccess` provides:

- The "8G" firewall rules (query-string/URI/user-agent/referrer/cookie/request-method blocking)
- HTTPS enforcement and `www` → apex canonical redirect
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, HSTS, CSP)
- gzip compression, browser caching (`ExpiresByType`) and `ErrorDocument 404 /404.html`

Notes:

- `.htaccess` is Apache-only; on other servers (nginx, GitHub Pages) you get a plain static site and should configure HTTPS/headers/caching in that server instead. The CSP allows the Aparat live-stream embeds used on the `mh11/` and `wexort/` pages (`frame-src https://www.aparat.com`).
- CSS/JS are cached for 1 week — bump the cache or hard-refresh after deploying template changes.

## Tech

- Bootstrap 3.3.7 (`css/bootstrap.min.css`, `js/bootstrap.min.js`) — grid classes used: `container`, `row`, `col-sm-4`, `col-md-12`, `img-responsive`, plus scrollspy.
- jQuery 3.7.1 (`js/jquery.min.js`) + custom `js/main.js` (preloader, smooth scroll, mobile nav/dropdown, back-to-top).
- Font Awesome 6.7 icons; the Aparat logo is an inline SVG (`.aparat-icon`).

## License

Template code is licensed under the license in [LICENSE](LICENSE) (AGPL-3.0). Third-party components keep their own licenses: Bootstrap (MIT), jQuery (MIT), Font Awesome Free (CC BY 4.0 for icons / SIL OFL for fonts). Replace the bundled fonts and images with assets you have the rights to use before redistributing.
