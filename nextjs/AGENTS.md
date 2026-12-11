# AGENTS.md: pet boarding website template (Next.js)

Website for a cat boarding house or pet hotel, with rooms and prices, a daily routine, the staff and a booking form. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of this page is the visual reference; edit this project, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-part`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Interactive parts and the selectors they use:
  - `components/sections/Nav.tsx` (client component): phone menu, hide on scroll down; `.nav__toggle`, `.nav__close`, `#menu`
  - `components/ui/PausableScreen.tsx`: marks `.op-s1` with `data-paused` while it is off screen
  - `components/ui/ContactForm.tsx`: the booking form and its `.ct-status` line
- Selectors the scene scripts use: `.rm-room` (rooms), `.dy-rail` `.dy-track` (day).
- `style={{ '--len': '4' }}` = characters in that display line, spaces included: `The Tower` is 9, `Call` is 4, `Write` is 5, `Sill` is 4.
- The colour panels, gutters, the black hill, the disc and the curls are CSS and SVG, not images: recolour them through the colour variables in `styles/`.
- The opening facade has exactly twelve windows, the courtyard window exactly six panes and the quiet section exactly four rules: the motion CSS times each window and pane by its position, and each rule carries its own start tilt and colour in inline variables, so adding or removing one needs matching CSS.
- Colours and fonts are variables in the tokens file: `--color-1` #0b0a0a (black page and gutters), `--color-2` #f4f1ee (off-white text), `--color-3` #cf6224 (orange panels, sky, wordmark), `--color-4` #6e1116 (maroon panels), `--color-5` #5a3cd4 (violet panels), `--color-6` #bca59d (taupe panels and form), `--color-7` #a97d9c (mauve panels), `--color-8` #9b3418 (rust panel), `--color-9` #80a89b (sage panels), `--color-10` #e3b867 (mustard panels, button hover); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Book a stay buttons in the nav, the phone menu, the first screen and the footer: now `#contact`; owner's target: the online booking page, or keep `#contact` once the form is connected.
- Ask for dates in the Winter holidays notice on the first screen: now `#contact`; owner's target: a booking page or a page about holiday availability.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `cat`, `arrival`, `departure`, `room`, `notes`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()`, or delete the form.
- The name Sill (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (25, Unsplash: opening 6, rooms 3, letters 3, day 6, sitters 4, courtyard 2, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices: "From €31 a night" (opening), The Ledge €34, The Tower €39, The Burrow €31 a night, "fits two siblings" (rooms), "the second cat pays half" (faq).
- Size and team: twelve single rooms, four sitters, "sitters in the house day and night", one cat per room (opening, sitters, quiet, footer note, title and description).
- Location: Utrecht and the address "Example Street 1, 3500 AA Utrecht. Ring the green bell." (contact, footer); the phone +31 30 000 0000 and hello@sill.example are placeholders.
- Room details: a ledge forty centimetres deep, a radiator shelf, "the lamps go on at seven" (opening); a two-metre ledge, a hammock and a bird feeder, five shelves and a rope, a covered bed (rooms); "a heated ledge from October", own window and fresh-air vent (rooms, quiet).
- Guests named on the page: Olive ("Room 4 · Olive, staying nine nights"), the window names Pip, Moss, Bruno, Mochi, Saar (opening); the letters to "Ana" with days, times and room numbers (letters).
- Holiday offer: "Christmas and New Year rooms are open for booking" (opening).
- Service promises: an evening letter with a photo at half past six; a free half-hour visit, "the first night costs nothing extra", "most cats settle on the second day" (visit); medication including insulin "at no extra cost", "a sitter always picks up" (faq); "a sitter answers within one working day" (the form's thank-you line).
- Daily schedule: 07:00 breakfast, 09:30 window watch, 12:00 play hour, 14:00 long nap, 17:30 brushing, 21:00 lights low, a night sitter on the sofa downstairs (day).
- Staff: Noor, Jasper, Ilse and Daan (the owner) with their duties (sitters, letter signatures); the portraits are stock photos of real people, and their alt texts name them.
- The building and courtyard: two brick wings, a lawn, "a linden tree, sixty years old", a feeder refilled at seven, ivy that turns red in October, sparrows at six.
- House rules: no dogs at all, one cat per room unless siblings, a separate vent per room, "a cat clinic two streets away, on call day and night" (quiet).
- Booking terms: vaccinations at least two weeks before arrival and the passport on the first day; minimum stay two nights; day guests on weekdays from eight to six (faq).
- Hours: phone daily 8-20 (contact); drop-off and pick-up 8:00-11:00 and 17:00-19:00, Sundays evening only (faq, contact).
- "© 2026 Sill" and "Twelve rooms, four sitters, one courtyard" (footer).

## Known limits
- Without JavaScript the phone menu button cannot open the overlay. The footer repeats Rooms, A day at Sill, The courtyard, First visit and Book a stay, but Questions (`#faq`) has no other link on phones.
- In rooms, while the motion plays, the text inside each room panel is clipped until the panel has grown; it is complete when the panel is in the middle of the screen.
- Without scroll-driven animation support (Firefox today) or with reduced motion on, the scroll scenes do not run: the opening has no black hill, the day section shows its six panels as a plain grid, and the wheel scrolls natively.
- The handwriting face is a third font family used only for the three letters; drop it and use the body font if you need fewer font files.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Sill left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #0b0a0a, `on-surface` #f4f1ee, `primary` #cf6224, `maroon` #6e1116, `secondary` #5a3cd4, `taupe` #bca59d, `mauve` #a97d9c, `rust` #9b3418, `sage` #80a89b, `tertiary` #e3b867. Fonts: `font-gabarito`, `font-rethink-sans`, `font-playwrite-us-modern`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__icon`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`, `.m-surface-5`, `.m-surface-6`, `.m-surface-7`, `.m-surface-8`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
