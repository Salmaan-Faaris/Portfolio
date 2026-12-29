# Salman Faris - Portfolio

React + Vite portfolio covering AI/ML research, backend development, full-stack projects, and DevOps experience.

## Local development

Requires Node.js 22 (or a version supported by Vite 7).

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 4173
```

## Checks

```sh
npm run lint
npm run check:content
npm run test:contact
npm run build
```

`check:content` checks original project preservation, unique IDs, explicit metric values, HTTPS project links, and exact public asset filename casing. GitHub Actions runs these checks on pushes and pull requests. The workflow is not a deployment workflow.

## Content and structure

- [Profile and experience](src/data/profile.js): contact links and internship details. Aonz.ai begins July 2026, per the owner's correction.
- [Projects](src/data/projects.json): featured projects and earlier work. All 11 original project IDs are preserved; newer research and infrastructure projects are additions.
- [Achievements](src/data/achievements.json): hackathon and IEDC activity.
- [Documents](src/data/documents.json): public download paths.
- [Website resume](public/documents/Salman_Faris_CV.pdf): copy of the latest supplied resume, with the Aonz.ai start date corrected. The original external PDF is unchanged.
- [Application](src/App.jsx): section ordering and persisted theme preference.
- [Styles](src/index.css): responsive layouts, theme tokens, and reduced-motion support.

Project details use a native modal dialog with keyboard dismissal and focus restoration. The contact form submits messages through FormSubmit without opening an email application. See the contact delivery setup below.

## Editing guidelines

Keep existing projects unless removal is explicitly requested. Use `featured` to control the selected-work section; other projects remain in the expandable earlier-work section. Add only verified links and results. Metrics must include their display units and evaluation context. Screenshots are rendered from each project's `images` array.

## Before publishing

Changes are prepared and verified locally before publication. A pushed review branch is separate from merging into the production branch; confirm the hosting provider's deployment settings before promoting changes to production.

Verify all content, project source/demo URLs, and the downloadable resume. New projects without supplied repository links deliberately omit source buttons. Set a verified production canonical URL and `og:url` in [index.html](index.html); social image URLs should then be absolute production URLs. Build output is in `dist`; the deployment provider should use `npm run build` and publish that directory.

## Visuals, downloads, and project references

The shared `<SF />` brand mark appears in the header and footer, with a matching SVG favicon. The orbital-silk background uses an analytic WebGL light field rather than video or a third-party 3D engine. It adapts to theme, runs automatically with no Ambient option or stored pause preference, and suspends GPU work in hidden tabs. Reduced-motion preferences slow the background and disable pointer parallax; entrance animations remain disabled for that preference. Mobile rendering is capped near 30 fps, desktop follows the display up to roughly 60 fps, and fragment workload is capped at 1.2 million pixels. A CSS fallback covers unavailable or lost GPU contexts.

Download buttons animate a real PDF fetch and browser download handoff, not simulated download progress. Confirmation means the browser received the file, not that it was saved to disk.

Every project has labeled `references`. GitHub source buttons point to matched public projects; technical/model/dataset references are explicitly attributed and do not imply authorship. URL Shortener and the handwritten-digit notebook were matched to public GitHub sources during this review. Four projects currently lack matched public source repositories; provide exact links to add them without substituting unrelated repositories.

## Scroll flow and screenshot presentation

The graduation month is centralized in `profile.graduation`: April 2027. The website resume copy has matching graduation dates and retains the July 2026 Aonz.ai start date; the original external PDF is untouched.

Scroll entrances follow the original portfolio: a hidden, 24px-offset starting state is prepared in useLayoutEffect before paint, then revealed once with a 600 ms fade/slide, the original cubic-bezier(.25,.46,.45,.94) easing, and an 80-140 ms stagger. Elements are never reset or hidden again on return scrolling. Only opacity and individual translate animate, so layout and pointer tilt remain independent. Animation layers are released only after their underlying final style is restored. Keyboard focus reveals pending content immediately; reduced-motion preferences reveal everything without movement. No scroll hijacking is used.

The resume-review screenshots retain their original public image files. Explicit display-crop metadata removes browser bars, taskbars, and empty margins in the tile and project details. `ScreenshotCrop` presents only the intended original pixels, without generating or modifying the underlying screenshots.

## Education and responsive layout

The education section includes CUSAT (graduating April 2027), Higher Secondary Science at M.E.S Raja Residential School (2020-2022), and Secondary School at MEMS International School (2010-2020), restored from the original portfolio. CUSAT is plain text. The Aonz.ai FastAPI reference and PixDynamics company-site link are removed from Experience; other references remain.

Navigation and the hero use the mobile/tablet layout up to 900px. School cards stack below 700px. The background has no user-facing pause switch and ignores old saved pause preferences.

## Pointer interaction

The WebGL light field follows fine-pointer movement with damped position tracking, local ribbon attraction, and a soft light bloom that fades when the pointer leaves. Cards have no cursor-following lights or spotlight overlays. Skill, school, award, and hero cards retain subtle lift responses; project tilt remeasures after scrolling so hover does not get stuck. Touch devices and reduced-motion preferences do not get pointer-driven motion.

## Catch the Spark

An optional 20-second mini-game appears under Play, before Contact. Visitors tap/click the glowing target or use keys 1-9 (Enter/Space on the focused target also works). Misses have no penalty; targets hop after a catch or 0.5 seconds. A deadline-based timer prevents interval drift and late scoring. Best scores stay in localStorage; blocked storage does not prevent play. Leaving the game does not steal focus back from the contact form. No audio, login, server, tracking, or external game dependencies are used.

The pure game reducer and target-placement helpers live in [sparkGame.js](src/lib/sparkGame.js); the interface is in [MiniGame.jsx](src/components/MiniGame.jsx).

## MediConnect preview and game cleanup

MediConnect uses the original doctor illustration and geometric logo from the owner's local Medi project, matching the supplied visual reference. Copied assets are self-contained under `public/Images`, with a responsive preview in the project tile and details. Resume labels use plain English spelling without accents.

The game right panel is limited to score, timer, playfield, start/replay/end controls, and a compact final score. Instructions and personal-best information remain on the left. Technical accessibility instructions remain screen-reader-only.

## Contact delivery setup

The contact form posts JSON to `https://formsubmit.co/ajax/` using the recipient in `src/data/profile.js`. Name and message are required; subject is optional and defaults to Portfolio enquiry. No API secret or SMTP password belongs in the frontend. Messages are processed by the external FormSubmit service.

**One-time activation is required.** Submit one test from the preview/production website, open the FormSubmit activation email sent to `salmanfaris.n@gmail.com` (check Spam), and confirm the address. The service holds submissions until activation. If changing the recipient later, activate the new address too. See [FormSubmit activation help](https://formsubmit.co/help) and [AJAX documentation](https://formsubmit.co/ajax-documentation).

After deploying, submit a uniquely named test from the production domain and verify it arrives in the inbox with the name, subject, and complete message. Local automated checks mock the delivery endpoint: they do not send emails and do not prove inbox delivery. The UI says submitted only after the service accepts the request; it cannot verify inbox placement. If the service explicitly reports pending activation, the UI preserves the message and explains the fallback.

The form includes a honeypot, length/whitespace validation, a 30-second timeout, and duplicate-submit protection. Errors retain the entered fields for retry and never display a successful submission. A timeout is treated as unconfirmed (not as a definite failure), since the service may deliver before returning its response; the form retains the draft and asks visitors to wait before resending. Visitors who want a reply should include their email address in the message. The direct email link/copy control remains available if delivery is unavailable.
