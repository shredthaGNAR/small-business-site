# Millrace: a small-business website built with Astro

A static website for a small consultancy. It is fast by default (no framework, about one small script), works on any static host, and all of the business's own details live in a handful of files.

Everything on the site is example content. The business, the people, the clients, the quotes and the numbers are all invented, so replace them with your own before publishing.

## Commands

| Command | What it does |
| :-- | :-- |
| `npm install` | Installs the dependencies once |
| `npm run dev` | Shows the site at `localhost:4321` and updates as you edit |
| `npm run build` | Builds the finished site into `dist/` |
| `npm run preview` | Shows the built site locally, the way visitors will get it |
| `npm run check` | Type-checks the project |
| `npm test` | Builds the site, then runs all the tests |

`npm test` builds first because the page tests read the built site in `dist/`. `npm run test:fast` runs only the tests that don't need a build.

## Change your details

| What | Where |
| :-- | :-- |
| Business name, address, email, phone, web address, social links | `src/content/site.ts` |
| Services | `src/content/services.ts` |
| The team | `src/content/people.ts` |
| The four steps of how you work | `src/content/process.ts` |
| Case studies | One markdown file each in `src/content/cases/` |
| Headlines and other page copy | `src/pages/` |
| Colours, type sizes and spacing | `src/styles/global.css` |
| Favicon, app icon and the social share card | `public/` |

Start with `src/content/site.ts`. It holds the web address, which is also used for the sitemap and for the links search engines read.

### Add a case study

Copy one of the files in `src/content/cases/`, give it a new file name, and edit it. The file name becomes the end of the page's address. The build stops with a clear message if a required field is missing, so mistakes show up before the site goes live.

Lower `order` numbers are shown first. Each `services` entry must be an `id` from `src/content/services.ts`.

## The contact form

The form works from the first day, but until it is connected it opens a pre-filled email in the visitor's email app instead of sending anything itself.

To have messages delivered to your inbox, set one of these in `src/content/site.ts`:

```ts
// On Netlify:
contactForm: { netlify: true }

// With a form service that takes a plain HTML post, such as Formspree:
contactForm: { endpoint: 'https://formspree.io/f/your-form-id' }
```

Set one or the other, not both. With either set, the form posts to that service and the email fallback is removed.

## Before you publish

- Change `url` in `src/content/site.ts` to your real web address.
- Replace the example content, including the contact details.
- Replace the icons and the social share card in `public/` with your own.
- Check that the reply time and opening hours on the contact page suit you. They are in `src/pages/contact.astro`.

## Deploy

`npm run build` produces a plain static site in `dist/`, which any static host can serve: Netlify, Vercel, Cloudflare Pages, GitHub Pages and others. This project is not connected to a host, so follow your host's instructions for an Astro site.

## How it is put together

```
src/
├── content/          Your business details, services, team and case studies
├── content.config.ts The fields a case study must have
├── lib/              Small pieces of logic, each with its own tests
├── scripts/          The contact form's email fallback
├── styles/           Colours, type and shared styles
├── components/       Header, footer, cards, form and other building blocks
├── layouts/          The page shell shared by every page
└── pages/            One file per page
tests/                Tests for the logic, the components and the built pages
```

The page tests also check that every internal link on every page leads somewhere that exists.
