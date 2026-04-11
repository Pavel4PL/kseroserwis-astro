# Kontekst sesji — kseroserwis-astro
**Data:** 2026-04-11
**Cel:** Kontynuacja migracji chyla.com.pl z React SPA na Astro SSG.

---

## Tlo projektu

Strona firmowa **Kseroserwis Chyla** (chyla.com.pl) — sprzedaz, dzierzawa i serwis urzadzen biurowych Konica Minolta w regionie pomorskim (Slupsk i okolice).

**Stary stack (produkcja):** React 18 + Vite + Tailwind CSS + shadcn/ui + Supabase + Vercel
**Nowy stack (migracja):** Astro 5 SSG + React islands + Tailwind CSS + Supabase + Vercel

**Repozytoria:**
- Stary (produkcja): `Pavel4PL/chyla.com.pl` (branch `main`) — poprawki bezpieczenstwa scommitowane
- **Nowy (migracja): `Pavel4PL/kseroserwis-astro` (branch `master`)** ← TU PRACUJEMY

---

## Co juz zrobiono w projekcie Astro (12 commitow)

Cala strona zostala przepisana na Astro. Commity:

1. **Scaffold** — Astro z React, Tailwind, Sitemap
2. **Assets** — pliki statyczne, robots.txt, vercel.json z security headers (CSP, HSTS, Permissions-Policy)
3. **Data + Supabase** — cities.ts, products.ts, services.ts, pricing.ts, supabase client
4. **BaseLayout** — meta tagi, GTM, schema support, skip-to-content
5. **Navigation + Footer + WhatsAppButton** z ARIA accessibility
6. **Wszystkie sekcje homepage** — Hero, SocialProof, Services, Products, Pricing, FAQ, CTA, Testimonials, ClientsCarousel, About, Coverage, ScrollAnimation
7. **React islands** — ContactForm.tsx, CookieBanner.tsx, ProductInquiryDialog.tsx, PromoBanner.tsx
8. **Schema + Blog** — LocalBusinessSchema, BreadcrumbSchema, blog pages z SSG z Supabase
9. **Podstrony** — city pages (getStaticPaths), urzadzenia, polityka prywatnosci, regulamin, 404, admin
10. **Sitemap** — wylaczenie /admin/
11. **Cleanup** — ignore screenshots i capture script
12. **Tooling** — playwright + .vercel w .gitignore

---

## Architektura Astro

```
kseroserwis-astro/
├── src/
│   ├── layouts/BaseLayout.astro        ← wspolny layout (head, GTM, schema)
│   ├── pages/
│   │   ├── index.astro                 ← strona glowna (statyczne sekcje)
│   │   ├── urzadzenia.astro
│   │   ├── blog/index.astro            ← lista postow (SSG z Supabase)
│   │   ├── blog/[slug].astro           ← post (SSG z Supabase)
│   │   ├── miasto/[slug].astro         ← city pages (SSG z getStaticPaths)
│   │   ├── admin/blog.astro            ← admin panel (React island)
│   │   ├── polityka-prywatnosci.astro
│   │   ├── regulamin.astro
│   │   └── 404.astro
│   ├── components/
│   │   ├── *.astro                     ← statyczne komponenty (Navigation, Hero, etc.)
│   │   ├── ContactForm.tsx             ← React island (client:visible)
│   │   ├── CookieBanner.tsx            ← React island (client:idle)
│   │   ├── ProductInquiryDialog.tsx    ← React island (client:visible)
│   │   ├── PromoBanner.tsx             ← React island (client:load)
│   │   └── BlogAdmin.tsx              ← React island (client:only="react")
│   ├── data/                           ← dane statyczne (cities, products, etc.)
│   ├── lib/supabase.ts                 ← klient Supabase
│   └── styles/global.css               ← Tailwind + custom styles
├── public/                              ← statyczne assety
├── vercel.json                          ← security headers + redirects
└── astro.config.mjs                     ← Astro config (static output, React, Tailwind, Sitemap)
```

**Kluczowa zasada:** Wszystko co nie wymaga interaktywnosci jest czystym Astro (zero JS). React islands tylko dla: formularzy (ContactForm, ProductInquiry), cookie banner, promo banner, admin panel.

---

## Co zostalo do zrobienia

### Faza 1: Weryfikacja wizualna (PRIORYTET)
- [ ] Uruchom `npm run dev` i porownaj z produkcyjna strona `chyla.com.pl`
- [ ] Sprawdz kazda sekcje homepage: Hero, SocialProof, Services, Products, Pricing, FAQ, CTA, Testimonials, ClientsCarousel, About, Coverage
- [ ] Sprawdz responsywnosc (mobile, tablet, desktop)
- [ ] Sprawdz city pages (np. /miasto/slupsk, /miasto/koszalin)
- [ ] Sprawdz blog (/blog, /blog/[slug])
- [ ] Sprawdz podstrony (urzadzenia, polityka, regulamin)

### Faza 2: Testy funkcjonalne
- [ ] Formularz kontaktowy (wysylanie do n8n webhook)
- [ ] Product Inquiry dialog
- [ ] Cookie banner (consent + GTM)
- [ ] Admin panel blog (logowanie Supabase Auth, CRUD postow)
- [ ] Nawigacja mobilna (hamburger menu)
- [ ] WhatsApp button pozycja na mobile

### Faza 3: SEO i wydajnosc
- [ ] Zweryfikuj canonical URLs na kazdej stronie
- [ ] Sprawdz sitemap.xml (powinien miec wszystkie strony + posty bloga)
- [ ] Zweryfikuj structured data (LocalBusiness, BreadcrumbList, Product)
- [ ] Sprawdz robots.txt (/admin/ zablokowany)
- [ ] Porownaj rozmiar bundle z React SPA (powinien byc dramatycznie mniejszy)
- [ ] Lighthouse audit (cel: 90+ performance, 90+ SEO)

### Faza 4: Deployment
- [ ] Preview deployment na Vercel
- [ ] Przetestuj na preview URL
- [ ] Skonfiguruj domene chyla.com.pl na nowy projekt
- [ ] Zweryfikuj redirecty (vercel.json)
- [ ] Monitoruj po przelaczneniu

---

## Konta i serwisy

- **Hosting:** Vercel
- **Backend/DB:** Supabase (projekt `vaalhvdgyfyqxsganlna`)
- **Email:** Resend (przez Supabase Edge Function `send-contact-email`)
- **Webhook:** n8n na `n8n.chyla.com.pl`
- **Analytics:** Google Tag Manager (`GTM-KPP74VZH`)
- **Domena:** chyla.com.pl

---

## Zmienne srodowiskowe (.env)

```
PUBLIC_SUPABASE_URL=https://vaalhvdgyfyqxsganlna.supabase.co
PUBLIC_SUPABASE_ANON_KEY=<skopiuj z Supabase dashboard → Settings → API>
PUBLIC_GTM_ID=GTM-KPP74VZH
```

---

## Jak rozpoczac prace na laptopie

```bash
# 1. Sklonuj repo
git clone https://github.com/Pavel4PL/kseroserwis-astro.git
cd kseroserwis-astro
npm install

# 2. Stworz plik .env (wartosci powyzej, klucz anon z Supabase dashboard)

# 3. Uruchom dev server
npm run dev

# 4. Otworz http://localhost:4321 i porownaj z https://chyla.com.pl

# 5. Podaj Claude Code ten plik jako kontekst:
#    "Przeczytaj SESSION-CONTEXT.md i kontynuuj prace nad migracja Astro"
```

---

## Dokumentacja zrodlowa

Pelny plan migracji i spec architektoniczny sa w starym repo `chyla.com.pl`:
- `docs/superpowers/plans/2026-04-10-astro-migration.md` — plan krok po kroku
- `docs/superpowers/specs/2026-04-10-astro-migration-design.md` — decyzje architektoniczne
- `AUDIT-REPORT.md` — pelny raport audytu (problemy ktore migracja rozwiazuje)
