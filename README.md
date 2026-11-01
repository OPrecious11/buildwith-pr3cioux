# Buildwith_Pr3cioux

A cinematic, responsive portfolio for Precious Okhueleigbe. Warm ivory, aubergine, vermilion, and soft lilac give the site a bright editorial character. The project uses plain HTML, CSS, and JavaScript, with locally hosted fonts and images. It does not need npm, a framework, or a build step.

## Preview in VS Code

1. Extract the project and open the `buildwith-pr3cioux` folder in VS Code.
2. Open `index.html` using Live Server, if you already have that extension.
3. Alternatively, run `python3 -m http.server 5500` in the project folder and open `http://localhost:5500`.

To update an existing working folder, copy the revised source files and assets into it. Keep your existing `.git` folder. Preview the changes before pushing to your existing Vercel deployment.

## What changed

- A new typographic hero, geometric Outfit lettering, an asymmetric portrait frame, and a rotating curiosity stamp.
- A monochrome/color portrait control and subtle pointer depth on desktop, with reduced motion respected.
- A staggered gallery immediately after the opening, using real website captures.
- KEDAILIDA replaces Venueri in selected work, including its homepage, artwork portfolio, project notes, and live destination.
- Four filters: all work, products, websites, and experiments. Project dialogs include notes and keyboard-controlled galleries.
- A responsive mobile menu, touch-friendly controls, and swipeable testimonials.
- Collapsible capabilities and education, a compact writing section, and email copying.
- Native scrolling, staged reveals, a pause-motion control, and respect for the device's reduced-motion preference.
- Navigation, project links, and all content remain usable when JavaScript is disabled.

Your experience, testimonials, education, résumé, and contact destinations are retained. Venueri remains in your employment history. The résumé PDF is unchanged.

## Edit the portfolio

| File | Purpose |
| --- | --- |
| `index.html` | Main page content and layout |
| `css/portfolio.css` | Active design tokens, section styles, and responsive layouts |
| `css/fonts.css` | Locally hosted font declarations |
| `js/projects.js` | Project notes, links, gallery images, and captions |
| `js/main.js` | Menus, filters, dialogs, galleries, testimonials, and utility controls |
| `js/animations.js` | Scroll progress, active navigation, and entrance reveals |
| `assets/images/projects/` | Real project previews |
| `assets/images/officialpicture.JPG` | Your original portrait |
| `assets/precious-resume.pdf` | Your original résumé |

The older section stylesheets are retained for reference. The new page only loads `css/fonts.css` and `css/portfolio.css`.

## Project imagery

Moovable, CRIB, KEDAILIDA, and Color Palette use captured public website screens. KEDAILIDA has two views: its illustrated homepage and its artwork portfolio. These are presentation previews of the existing projects.

To add your own Figma exports, put the files in `assets/images/projects/`, update the corresponding `views` entries in `js/projects.js`, and change the relevant project image in `index.html`. The existing gallery controls will handle additional views automatically.

The original project notes are based on the supplied portfolio. KEDAILIDA’s notes describe the visible studio website; update its role and contribution when you add your own case-study material. Add research, design decisions, and measured outcomes when you want to expand the notes into full case studies.

## Hosting

Use your existing Vercel project and the same static-site workflow. The entry file remains `index.html`, and no additional service, paid dependency, or backend is required.

## Fonts

Outfit is the active font, hosted locally in four weights. Its geometric forms provide the rounded, contemporary feel requested. Its SIL Open Font License notice is included in `assets/fonts/Outfit-OFL.txt`. Older font files are retained but are not loaded by the page.

To use Dunbar, add your licensed Adobe Fonts web-project stylesheet to the head of `index.html`, or add the webfont files supplied with a self-hosting license to `css/fonts.css`. The display-font token already prefers `dunbar-tall`; adjust that name to match the exact family in your kit. Outfit remains the fallback. Dunbar files are not included in this archive.

Typography references: [Dunbar](https://fonts.adobe.com/fonts/dunbar) and [Outfit](https://github.com/Outfitio/Outfit-Fonts). Visual research included [Dennis Snellenberg](https://dennissnellenberg.com/) and [Studio Feixen](https://www.studiofeixen.ch/); the layouts and assets here are built for this portfolio.

## Verification

JavaScript syntax, local assets, internal anchors, unique IDs, and font decoding were checked. The four filters, project notes, gallery boundaries, portrait-color control, menu state, testimonial controls, email copying, and motion preferences passed isolated DOM checks. Desktop and mobile layout previews were rendered offline; they show the portrait’s color state. Native browser rendering and gestures were not exercised by those checks.

Live browser verification could not be completed because the preview browser's security policy blocks local preview files. Check the site in your own Live Server preview before publishing.
