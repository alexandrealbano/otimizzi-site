# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## What this is

Marketing/institutional site for **Otimizzi**, based in Cruz - CE, Brazil. Four business lines: solar energy (fotovoltaica), commercial automation & IT systems, electrical materials retail, and digital certificates (e-CPF/e-CNPJ).

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4, statically exported and served from GitHub Pages at **otimizzi.com** (`public/CNAME`, repo `alexandrealbano/otimizzi-site`).

There is no backend, no database, no CMS and no test suite. All content is hardcoded in the page files.

## Commands

```bash
npm run dev     # dev server on localhost:3000
npm run build   # static export to ./out (output: 'export')
npm run start   # serve a production build
npm run lint    # eslint (flat config; runs bare `eslint`, no path arg)
```

## Architecture

### Route structure

Every route is one self-contained `page.tsx`. There is **no** `components/` directory, no `src/` directory, and no shared layout beyond the root one. Sections (header, hero, cards, contact, footer) live inline as JSX blocks separated by Portuguese comments. Keep this pattern unless explicitly asked to refactor.

- `app/page.tsx` — homepage. Sections carry **numbered** comments: `{/* 1. CABEÇALHO (Header) */}` … `{/* 7. RODAPÉ (Footer) */}`. Contains a native `<details>` mobile menu (no client JS), hero (with CTAs to `/certificado-digital` and `/automacao`), three floating circular cards (all three link to a page), "Nossos Pilares de Otimização" (4 pilares), a dark "Venda mais e fique em dia com o fisco" highlight with Certificado + Automação cards, segmented WhatsApp contact cards, full footer.
- `app/automacao/page.tsx` — landing page for the commercial automation product line, reached from the homepage's "Sistemas de Automação & TI" circular card (`href="/automacao"`). Uses **unnumbered** uppercase comments (`{/* HERO SECTION - AUTOMAÇÃO */}`). Has its own simplified header and footer — it does not reuse the homepage's. Has an "Assine online" section (`#assinar`) and "Assinar Online" buttons pointing to `ASSINAR_ONLINE` (`https://sistema.otimizzi.com/assinar`): plans, card payment and access are served by the subscriptions system on the Mac Studio, because this site is static — no prices here, they come from that page. Also has an "Otimizzi PDV" app section (features taken from `/privacidade` and `/suporte`), implantação steps, a combo section cross-selling `/certificado-digital`, a `<details>` FAQ and a floating WhatsApp button.
- `app/certificado-digital/page.tsx` — landing page for digital certificates (e-CPF/e-CNPJ, A1/A3), reached from the "Certificados Digitais" card and nav. Same structure as `/automacao`: uses-of-certificate grid, type cards, steps, a combo section cross-selling the automation system, `<details>` FAQ, floating WhatsApp button. No prices or validity promises beyond generic A1/A3 descriptions — don't invent any.
- `app/energia-solar/page.tsx` — landing page for the solar line, reached from the homepage's "Soluções Fotovoltaicas" card. Same structure as `/automacao` (own header/footer, WhatsApp CTA with a pre-filled `?text=` message). The four steps and the three audience cards are generic, built from the homepage copy; no figures (kWp, years, client counts) are claimed — don't invent any.
- `app/privacidade/page.tsx` and `app/suporte/page.tsx` — privacy policy and support pages for the **Otimizzi PDV** mobile app (URLs required by app stores). Narrow single-column layout, own minimal header. Contact e-mail is `contato@otimizzi.com`.
- `app/layout.tsx` — root layout; sets `metadataBase`, canonical, Open Graph (`public/og-image.png`) and loads the Geist fonts as CSS variables. Each page other than the home exports its own `metadata`.
- `app/sitemap.ts` / `app/robots.ts` — generate `sitemap.xml` / `robots.txt` at build time (`dynamic = "force-static"` is required for `output: 'export'`). **Add every new route to the sitemap list.**

### Styling

- Tailwind v4 utility classes written directly in JSX. `app/globals.css` holds only the `@import "tailwindcss"`, the `@theme inline` font/color mappings, and base `body` rules.
- Brand colors are **hardcoded hex literals**, not theme tokens — reuse them verbatim:
  - `#1e3a5f` — navy (headings, primary text)
  - `#f5a623` — amber (CTAs, hover accents)
  - `purple-600` — the automation/IT/certificates line
  - `slate-*` — neutrals
- Fonts: Geist Sans/Mono come in via `next/font/google` and are exposed as `--font-geist-sans` / `--font-geist-mono`, mapped to Tailwind's `--font-sans` / `--font-mono`. They apply through the `font-sans` class on each page's root `<div>`; `globals.css` separately sets `body { font-family: Arial, Helvetica, sans-serif }`, which is what unwrapped text would fall back to.
- `globals.css` still carries the create-next-app `prefers-color-scheme: dark` variables, but both pages hardcode light backgrounds (`bg-slate-50`, `bg-white`), so dark mode is effectively inert. Don't assume dark-mode support exists.

### Assets

`public/` holds the logos, favicons and legal PDFs. Only a few files are actually referenced:

- `logo_nome.png` — the only logo used (headers + footer; resized to 720px wide, ~80KB — keep assets small since `images.unoptimized` is on). `og-image.png` is the 1200×630 share preview. The other `LOGO*.png/jpg/ico` files and the create-next-app SVGs are unused leftovers.
- `dpn.pdf`, `dpc-ac-validv5.pdf` — legal documents linked from the homepage footer.
- The homepage hero background is a **remote Unsplash URL** set via inline `style={{ backgroundImage: ... }}`, not `next/image`.

### Deployment constraints

`.github/workflows/deploy.yml` runs `npm ci && npm run build` on Node 24 and publishes `./out` to GitHub Pages on every push to `main`.

Because of `output: 'export'`, server-only Next.js features are unavailable: no API routes, no server actions, no ISR, no middleware, no runtime image optimization (`images.unoptimized: true` is set for this reason). Anything dynamic has to be client-side or an external link.

### Contact flows

All contact is via `wa.me` deep links — there is no form. Landing pages define `WHATSAPP_*` constants with a pre-filled `?text=` starting "Olá! Vim pelo site da Otimizzi…" so the team can tell which page/CTA a lead came from. Three numbers, segmented by business line; keep them attached to the right segment:

| Segment | Number | Link |
| --- | --- | --- |
| Informática, Automação & Certificados | (88) 9 9997-4367 | `https://wa.me/5588999974367` |
| Energia Solar | (88) 9 9824-2869 | `https://wa.me/5588998242869` |
| Materiais Elétricos | (88) 9 9652-3134 | `https://wa.me/5588996523134` |

The solar pilar also links out to Otimizzi's external solar-energy FAQ at `https://faqsolar.otmzi.com`. The `otmzi.com` domain is intentional — it is a separate Otimizzi property, not a typo of `otimizzi.com`. Leave it as is.

## Notes and gotchas

- **Next.js version.** `package.json` pins `next` and `eslint-config-next` to an exact `16.2.9` — newer than Claude's training data. Per `AGENTS.md` (imported above), read the relevant guide under `node_modules/next/dist/docs/` before writing anything that touches Next.js-specific APIs or conventions.
- **Content is business-critical and in pt-BR.** Headings, copy, phone numbers, the address (Rua 6 de Abril, 466, Loja 08 — Centro, Cruz - CE, CEP 62595-000) and the CNPJ (32.381.563/0001-63) must be preserved exactly during structural or styling work. Ask before changing any of it.
- **`public/CNAME` must contain only the bare domain** (`otimizzi.com`), no trailing shell syntax. It was once committed containing a literal `echo ... > public/CNAME` command, which breaks the GitHub Pages custom domain. Verify the file's actual bytes before touching it.
- **Internal links to `/` must use `next/link`** (`@next/next/no-html-link-for-pages` fails lint otherwise). Run `npm run lint` and `npm run build` before committing; Node lives at `/opt/homebrew/bin` and may not be on the shell PATH.
- **Emphasis inside JSX text needs real markup.** Markdown syntax such as `**bold**` renders as visible asterisks in JSX — use `<strong>`. This bug previously shipped in `app/automacao/page.tsx`.
- The root layout declares `lang="pt-BR"` to match the content; keep it that way when editing `app/layout.tsx`.
