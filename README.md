# Final Project — Personal Portfolio

A clean, minimal portfolio website built with **plain HTML, CSS and
JavaScript**. There is no build step, no framework, and no database.

> **Note on the database:** this project was planned to include Supabase,
> but a portfolio does not need one. Everything here works with static files,
> so the site can be hosted anywhere for free. The contact form works without
> a server: it opens the visitor's email app, or you can connect a free form
> service in `js/config.js`.

---

## 1. Run the site

The simplest way is to double-click `index.html`.

For a more realistic setup (and to test the clean URLs), run the small local
server:

```bash
node server.js
```

Then open <http://localhost:3000>.

Node is already installed on most computers. Nothing needs to be installed
with npm.

---

## 2. What is in this folder

```
final project/
├── index.html          Home page
├── about.html          About me + skills
├── projects.html       Project gallery
├── contact.html        Contact details + form
├── favicon.svg         Small icon in the browser tab
├── server.js           Optional local server
├── css/
│   └── style.css       All styling for every page
├── js/
│   ├── config.js       Optional contact-form endpoint
│   ├── main.js         Menu and footer year
│   └── contact.js      Contact-form checks and sending
└── images/
    └── README.txt      Where to put your photo and screenshots
```

---

## 3. The three rules of editing

### Rule 1 — Yellow means "replace me"

Any text with a soft yellow highlight is a placeholder:

```html
<span class="placeholder">Your Name</span>
```

Replace the words, then **remove `class="placeholder"`** so the highlight
disappears:

```html
<span>Amara Okafor</span>
```

### Rule 2 — Search for `EDIT`

Each page has comments that begin with `EDIT:`. Use your editor's search
(<kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + <kbd>F</kbd>) and type `EDIT` to jump through
every spot that needs your details.

### Rule 3 — Change text, not tags

You only edit what sits **between** tags. Keep the tags themselves.

Safe:

```html
<h1>Hi, I'm <span class="placeholder">Your Name</span>.</h1>
```

Not safe — this deletes the page structure:

```html
<h1>Hi, I'm Your Name.
```

After each change: save the file, then refresh the browser
(<kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + <kbd>R</kbd>).

---

## 4. Your editing checklist

### Every page

- [ ] Replace `Your Name` in the header and footer.
- [ ] Change the `Y` in the round logo mark to your initial.
- [ ] Update the `<title>` and the `<meta name="description">` in the `<head>`.

### `index.html` — Home

- [ ] Your headline.
- [ ] Your short introduction (2–3 sentences).
- [ ] The three facts under the buttons.
- [ ] Your city, your initials and the availability badge.
- [ ] Add your photo (see the comment near the `.portrait` block, and
      `images/README.txt`).
- [ ] The three "What I focus on" cards, if you want different wording.

### `about.html` — About

- [ ] Your headline and one-line summary.
- [ ] Three paragraphs of your story. You may delete the third.
- [ ] The quick-facts box: city, course, what you are looking for, languages.
- [ ] All three skill descriptions.
- [ ] The tools list: add or remove `<li class="tag">` lines.
- [ ] The "Currently learning" note.

### `projects.html` — Projects

- [ ] Page headline and introduction.
- [ ] Every project title and description.
- [ ] Every project's tags.
- [ ] Every project's "View website" link. Replace `href="#"` with your real URL
      and remove `class="is-placeholder"` from that link.
- [ ] Optional: replace the coloured number blocks with screenshots.
- [ ] Optional: add more projects using the template at the bottom of the file
      (see section 5 below).

### `contact.html` — Contact

- [ ] Headline and introduction.
- [ ] Your email address. It appears in **two** places: the visible link and
      `data-email="..."` on the `<form>`. They must match.
- [ ] Your phone number, or delete that whole block.
- [ ] Your location.
- [ ] Your social links. Delete the `<li>` items you do not use.
- [ ] Your usual reply time.

### `js/config.js`

- [ ] Nothing, unless you want messages sent without opening an email app
      (see section 6).

---

## 5. Setting your skill levels

In `about.html`, each skill has two connected parts.

**Part 1 — the level word.** Replace `[Your level]` with one of:

- Starting
- Getting there
- Confident
- Advanced

**Part 2 — the bar.** Find the `<span>` inside the bar and change the `w-` class:

| Class   | Bar filled | Suggested word |
| ------- | ---------- | -------------- |
| `w-25`  | 25%        | Starting       |
| `w-50`  | 50%        | Getting there  |
| `w-75`  | 75%        | Confident      |
| `w-100` | 100%       | Advanced       |

Also update `aria-valuenow` to the same number as the bar (25, 50, 75 or 100).
`aria-valuemax` is already 100. This keeps the page readable by screen readers.

Example:

```html
<span class="skill-level">Confident</span>

<div class="bar" role="progressbar" aria-label="HTML skill level"
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="75">
  <span class="fill-yellow w-75"></span>
</div>
```

Be honest. A visitor trusts "getting there" more than a perfect bar that cannot
be backed up in conversation.

### Adding another skill

Copy one whole `<article class="skill-card">...</article>` block in
`about.html` and paste it after the last one. Change the name, level, bar and
description. The three-column layout becomes two rows automatically.

---

## 6. The contact form

### Default behaviour — no setup

When a visitor submits the form:

1. JavaScript checks the fields.
2. If something is wrong, a red message appears under that field.
3. If everything is valid, the visitor's email app opens with a ready-to-send
   message addressed to you.

This works on a static site, with no database and no server.

**Important:** change `data-email="you@example.com"` on the `<form>` in
`contact.html` to your real address, and change the visible email link above it
to the same address. The form will show an error if it still sees the
placeholder.

### Optional — receive messages without opening an email app

1. Create a free form at <https://formspree.io>.
2. Copy the endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
3. Open `js/config.js` and paste it:

```js
const CONTACT_FORM_ENDPOINT = "https://formspree.io/f/abcdwxyz";
```

4. Save and refresh. The form will now post in the background and show a thank-you
   message.

The endpoint is public, which is normal for form services. Never put a password
or private API key in front-end code.

The form includes a hidden spam trap (`_gotcha`). Leave it in place.

---

## 7. Adding a new project

At the bottom of `projects.html` there is a hidden `<template>`. It does not
appear on the page — it is a blank card to copy. The page currently shows two
project cards; add as many as you need.

1. Open `projects.html` and find `<template id="project-template">`.
2. Copy the `<article>...</article>` inside it.
3. Paste it inside `<div class="project-grid">`, after the last card.
4. Change:
   - the number (`03`, `04`, …)
   - the category label (`Website`, `Interface`, `JavaScript`)
   - the title, description and tags
   - the website link
5. When you have more than two projects, delete the sentence under the grid
   that begins "Two projects for now".

### Where the project website link goes

Each card ends with a `.project-links` block. The `#` inside `href` is where the
project's address goes:

```html
<div class="project-links">
  <a class="is-placeholder" href="#">View website →</a>
</div>
```

Change it to your real address and remove `class="is-placeholder"`:

```html
<div class="project-links">
  <a
    href="https://my-project.netlify.app"
    target="_blank"
    rel="noopener noreferrer"
    >View website →</a
  >
</div>
```

`target="_blank"` opens the project in a new tab. `rel="noopener noreferrer"`
is the safe companion to it. If you do not want a new tab, remove both
attributes and keep the `href`.

---

## 8. Changing the look

Almost all design values live at the top of `css/style.css`:

```css
:root {
  --bg: #ffffff;
  --text: #111111;
  --green: #2e7d32;
  --blue: #1d4ed8;
  --red: #c62828;
  --yellow: #f2c200;
}
```

Change a value and every page follows. Keep the design minimal:

- white background, near-black text
- one accent colour per idea (green = available, blue = links,
  red = errors/required, yellow = learning/placeholders)
- thin borders instead of heavy shadows

The accent classes used in `index.html` are `green`, `blue`, `red` and
`yellow` on cards, plus `.thumb-green`, `.thumb-blue`, `.thumb-yellow` and
`.thumb-red` on project previews.

---

## 9. Publish the site

Any static host will work. No build command is needed.

**Netlify (drag and drop)**

1. Go to <https://app.netlify.com/drop>.
2. Drag the whole `final project` folder onto the page.
3. Netlify gives you a free address. You can rename it in Site settings.

**Vercel**

1. Push the folder to GitHub.
2. Import the repository at <https://vercel.com>.
3. Choose "Other" as the framework — no build command, no output folder.

**GitHub Pages**

1. Push the folder to a GitHub repository.
2. Open Settings → Pages.
3. Choose the `main` branch and the root folder.
4. Wait a minute for the address to appear.

Before publishing, open every page and click every link. Check the site on a
narrow window too, which is how it will look on a phone.

---

## 10. Common mistakes

| Problem | Likely cause |
| --- | --- |
| A yellow highlight is still visible | Remove `class="placeholder"` from that element. |
| The menu button does nothing | `js/main.js` is missing, or was renamed. |
| The contact form says it is not connected | Update `data-email` on the form **and** the email link. |
| The contact form sends nothing | No endpoint is set, so it should open an email app. Check the address. |
| An image does not appear | The path is wrong. Put the file in `images/` and use `src="images/file.jpg"`. |
| Styles disappeared | The path `css/style.css` changed. Keep the folder names. |
| Page looks broken after an edit | Undo the edit (<kbd>Ctrl</kbd>/<kbd>Cmd</kbd> + <kbd>Z</kbd>), then check that every opening tag still has a closing tag. |

---

## 11. Before you submit

- [ ] No yellow placeholders left.
- [ ] No `you@example.com` left.
- [ ] No `href="#"` left on a link you claim works.
- [ ] Every page has your correct name in the header and footer.
- [ ] The site works on a phone-sized window.
- [ ] You can explain every line you added.
- [ ] You have replaced the example project text with your own work.

The last point matters most. A small, honest portfolio that you understand
beats a large one that you cannot explain.
