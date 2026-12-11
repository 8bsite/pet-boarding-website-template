# Sill: pet boarding website template (Next.js)

A one-page website for a cat boarding house or pet hotel: rooms with prices, evening letters, a day's routine, the sitters, the courtyard, a first-visit guide, questions and a booking form. Colour panels on a black page, with scroll-driven motion.

This is the Next.js (App Router, TypeScript, static export) version of the pure HTML and CSS template. It looks and behaves the same.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-checks and writes the static site to out/
```

## Where things are
- `app/page.tsx`: the page, one component per section.
- `components/sections/`: the sections (markup and text). `Nav.tsx` is a client component: phone menu and the bar that hides on scroll.
- `components/ui/`: the interactive parts: `ContactForm.tsx` (booking form) and `PausableScreen.tsx` (pauses the first screen's animation while it is off screen).
- `styles/` and `app/globals.css`: the CSS. Colours and fonts are variables in the tokens file.
- `lib/motion/`: the scroll motion (`kit.js`, `scenes.js`), started by `components/Motion.tsx`.
- `app/layout.tsx`: metadata, fonts and the motion switch.

## Make it yours
Change the text, photos, colours and name in the section files and the tokens file. The booking form sends nothing yet: connect it in `components/ui/ContactForm.tsx`. `AGENTS.md` lists what to keep, what to replace and what to ask the site owner.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-gabarito`, `font-rethink-sans`, `font-playwrite-us-modern`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## License
See `LICENSE`. Photo credits are in `CREDITS.md`.
