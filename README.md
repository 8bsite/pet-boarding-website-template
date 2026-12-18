# Free HTML pet boarding website template with scroll animations and no libraries

Pet boarding website template for a small cattery or pet hotel, laid out as a single page: three room types with nightly prices, a timed daily routine, four sitters, house rules and a booking form. Among free pet boarding website templates, this one is built around a place. Flat colour panels sit on a black page, and the scrolling effects are plain CSS, with no JavaScript library, all in one HTML file.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/pet-boarding-website-template/)** · **[Use this template](https://github.com/new?template_name=pet-boarding-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/pet-boarding-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/sill/)**

<a href="https://8bsite.github.io/pet-boarding-website-template/"><img src="previews/desktop.png" alt="Pet boarding website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/pet-boarding-website-template/"><img src="previews/phone.png" alt="Pet boarding website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/pet-boarding-website-template/"><img src="previews/scroll.gif" alt="Pet boarding website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/pet-boarding-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/pet-boarding-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/pet-boarding-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/pet-boarding-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Turn this template into the site for <my boarding business: the animals I take, my town and address, the room types with nightly prices, the daily routine with times, the team, vaccination rules, minimum stay, drop-off hours, how guests book>. Replace the brand name, town, rooms, prices and sitters first. Keep twelve facade windows and four house rules. Motion is CSS scroll-driven animation plus the inline motion kit: keep the gate script in the head, the data-8b-section and data-8b-motion attributes and the classes AGENTS.md lists; add no animation library. Never invent prices, hours, addresses, vet clinics, reviews or contacts; ask me.
```

Begin with the facts only the owner knows: town, address, phone, the three nightly prices, vaccination rules, minimum stay, drop-off hours and the real team. This pet boarding website template suits a vibe coding session in Cursor, Claude Code or Codex. Instruct the agent to ask for these and never invent a vet clinic, a price or a sitter. After that it should find the old name in any capitalisation, replace every hit and set the footer wordmark's --len value to the new name's length. Do not rename the section ids or the classes named in AGENTS.md, and keep the twelve facade windows and four house rules: the grid is built for those counts.

No agent? Click **[Use this template](https://github.com/new?template_name=pet-boarding-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: black top bar: wordmark, five section links, Book a stay button; hides on scroll down; phone menu overlay of colour panels.
- **Rooms with a view, for cats.**: two screens: a grid of colour panels with headline, photo, intro, price and buttons, then a facade of twelve coloured windows (demo: twelve rooms, five with cats). A mouse wheel scrolls smoothly across the whole page; on load the first panels slide in, then as you scroll on, a black hill swallows the first screen while its panels drift apart and the facade's twelve windows fill in.
- **Three shapes of room**: room types as panels of different shapes, each with photo, text and price per night, plus an "every room has" list (demo: Ledge, Tower, Burrow). Several headings rise line by line as they arrive. Tied to scroll, each room panel opens out from a square in its corner and the tall room's name turns to run up its edge.
- **A letter every evening**: three short notes in a handwriting font with photos (demo: the evening letters sitters send to owners); works as testimonials. Here, in the team and on the first visit, photos peek up inside their frames as you scroll and hand-drawn curls draw themselves.
- **A day at Sill**: pinned horizontal track of six timed panels under a sky band (demo: the cats' daily schedule from 07:00 to 21:00). Pinned, the six timed panels slide sideways under a sky band that shifts through six colours as a black sun rises and sets.
- **Four people, always in the house**: team of four: portraits behind coloured ledges at stepped heights, name and role on each ledge.
- **Every window faces the courtyard**: one photo cut into six window panes by black mullions, with heading, text, a three-item list and a second photo with caption (demo: the courtyard view). Tied to scroll, the six panes of the window photo slide from scattered offsets into one picture as their tints fade.
- **Your first visit**: four numbered steps as a rising staircase of panels, a photo on the top step (demo: what happens on a first visit).
- **A quiet house, by rule**: four rules or promises as panels with one big word each (demo: No dogs, One cat, Own air, Vet close). Four rule panels start tilted, scattered and orange, then settle into a row in their own colours as each big word thins.
- **Questions owners ask**: questions and answers (native &lt;details&gt;) beside a heading panel with a phone link.
- **Book a room**: booking form framed by four contact panels: Call, Visit, Hours, Write (phone, address, opening hours, email are placeholders). Tied to scroll, the Call, Visit, Hours and Write panels slide in from four sides to frame the booking form.
- **Footer**: black footer: links, address, phone, email, a one-line note, copyright with the Design: 8B credit, and a large wordmark.

## Design

![#0b0a0a](https://img.shields.io/badge/-%230b0a0a-0b0a0a?style=flat-square) black page and gutters  
![#f4f1ee](https://img.shields.io/badge/-%23f4f1ee-f4f1ee?style=flat-square) off-white text  
![#cf6224](https://img.shields.io/badge/-%23cf6224-cf6224?style=flat-square) orange panels, sky, wordmark  
![#6e1116](https://img.shields.io/badge/-%236e1116-6e1116?style=flat-square) maroon panels  
![#5a3cd4](https://img.shields.io/badge/-%235a3cd4-5a3cd4?style=flat-square) violet panels  
![#bca59d](https://img.shields.io/badge/-%23bca59d-bca59d?style=flat-square) taupe panels and form  
![#a97d9c](https://img.shields.io/badge/-%23a97d9c-a97d9c?style=flat-square) mauve panels  
![#9b3418](https://img.shields.io/badge/-%239b3418-9b3418?style=flat-square) rust panel behind the rooms heading and the Brushing hour  
![#80a89b](https://img.shields.io/badge/-%2380a89b-80a89b?style=flat-square) sage panels  
![#e3b867](https://img.shields.io/badge/-%23e3b867-e3b867?style=flat-square) mustard panels, button hover

**Gabarito**: heavy, tight grotesk headings, set very large. **Rethink Sans**: body text, buttons, uppercase labels. **Playwrite US Modern**: handwriting for the sitters' letters (Google Fonts). Flat, square panels of saturated colour sit on a 12-column grid, the black page showing through as thick gutters, and every photo fills its panel edge to edge. Room panels differ in shape, first-visit steps rise like a staircase and black mullions cut the courtyard photo into six panes.

## Questions

**Does the booking form send requests?**  
No. The form asks for name, email, the cat's name, dates, a room and notes. It only checks that name and email are filled in before showing a thank-you line; nothing is sent. Hook it up to Formspree or Netlify Forms, or take the form out and keep the email link. AGENTS.md lists the steps, and the line that promises an answer within one working day needs editing too.

**What should a dog boarding or pet hotel website show?**  
Owners look for the vaccines you require and by when, nightly prices, who looks after the animals, how a day goes, and a form to ask for dates. This template has all of those for cats. For dogs, swap the cat photos and wording and rewrite the four house rules and the vaccine answer. Add reviews and a map yourself.

**Can I use it as a pet sitting website template?**  
Yes. As a pet sitting template it needs three changes: rename the room types as the packages you sell, turn the evening letters into the updates you send owners, and swap the four sitter portraits for your own people. Then edit the six timed slots of the day and add your town, phone and prices. The repository also has a [Next.js Tailwind website template](https://8b.com/templates/tailwind/) version of the same page in the nextjs folder, with Tailwind CSS v4 set up.

## Is it the right base?

Choose this template when guests sleep over and the pitch is the place: a cattery, a pet hotel or a small kennel. As a pet care website template it suits animals that stay, not a dog walker who comes to the door; for a clinic with appointments, the template for an [animal hospital](https://8b.com/templates/burrow/) fits better. No CDN is involved, so look and motion stay identical: the build is one file of about 27 KB gzipped, whereas the GSAP edition weighs around 75 KB across five requests. Booking is the weak point: the form delivers nothing until a form service is connected, and you get no availability calendar or payment.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, form, email) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/pet-boarding-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 110 KB, no build step. Chrome and Edge 108+, Safari 16+, Firefox 121+ (it uses container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 96 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
