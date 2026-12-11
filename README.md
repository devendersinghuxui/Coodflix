# Coodflix Studio

Website for **Coodflix**, a design and development studio: coodflix.com

Built with Next.js (App Router), deployed on Vercel.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Home: services, before/after, work, pricing, process, blog, audit form |
| `/services` and `/services/<slug>` | Website design & development, SEO, Mobile app UI/UX design |
| `/work/<slug>` | Case studies: AllayPay, Foodieland, OPD Saathi |
| `/blog` and `/blog/<slug>` | Blog posts written in MDX |
| `/privacy` | Privacy policy |
| `/sitemap.xml`, `/robots.txt` | Generated automatically |

## Where to edit things

- **Site settings** (email, socials, form key): `lib/site.ts`
- **Service pages** (text, prices, FAQs): `lib/services.ts`
- **Case studies**: `lib/work.ts`
- **Home page**: `app/page.tsx`
- **Styles**: `app/styles/site.css` (home and shared) and `app/styles/pages.css` (inner pages)

## Writing a new blog post

1. Copy one of the files in `content/blog/` and rename it, e.g. `content/blog/my-new-post.mdx`. The file name becomes the URL.
2. Update the `meta` block at the top (title, description, date `YYYY-MM-DD`, read time, tags).
3. Write the post in Markdown below it.
4. Open `lib/posts.ts`, import the file and add it to the list.

The sitemap, blog page and home page pick it up automatically.

## Environment variables (Vercel > Project > Settings > Environment Variables)

| Name | Example | Does |
| --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `919876543210` | Shows the WhatsApp button. Country code + number, digits only. |
| `NEXT_PUBLIC_GA_ID` | `G-ABC123XYZ` | Turns on Google Analytics, loaded only after the visitor accepts. |

Redeploy after changing them.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check
```

## Deploy

1. Import this repo in Vercel (framework preset: Next.js, defaults are fine).
2. Add the environment variables above.
3. In Vercel > Project > Domains, add `coodflix.com` and `www.coodflix.com`, then update the DNS records at Hostinger as Vercel shows.
4. In Google Search Console, add the domain and submit `https://coodflix.com/sitemap.xml`.
