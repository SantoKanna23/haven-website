# Haven Counselling Centre: website

A two-language website (English and Tamil) for Haven Counselling Centre.
It is plain HTML, CSS and JavaScript, with no build step and nothing to install.
All wording comes from the Haven brochure (`HAVEN COUNSELLING CENTRE.pdf`).

```
haven-website/
├── index.html              English page
├── ta/index.html           Tamil page
├── css/styles.css          Shared design (colours taken from the Haven logo)
├── js/main.js              Contact details and mobile menu
└── images/                 ← all pictures; see images/README.md to replace them
    ├── logo.jpg            Haven logo (from the brochure)
    ├── services/*.jpg      Photos from the 8 service posters
    └── team/*.jpg          Photos of the 4 counsellors
```

## Replacing images with better-quality ones

The current photos were cut from the brochure PDF, so they are small. To improve one, put a
better photo into `images/` **with the same file name**. No code changes are needed.
[`images/README.md`](images/README.md) lists every image, where it appears and the recommended size.

## Page sections

About us · Vision & mission · Core values · Our promise · Services (8) · Meet our counsellors (4) ·
How counselling works (6 steps) · Ethical practice and client rights (18) · How to book (5 steps) · Contact

## Booking

All "Book" buttons open the Google Form: https://forms.gle/X9Hq9an4twRq2QpeA
The website itself stores nothing.

## Changing contact details

Edit the `HAVEN_CONTACT` block at the top of `js/main.js` (email, Instagram, Google Form link).
The same values also appear in the HTML as fallback text, so update both HTML files too
(search for `havenmentalhealth2027@gmail.com` or `forms.gle`).

## Before launch, please check

1. **Tamil page:** ask a native Tamil speaker to read `ta/index.html` once.
2. **Counsellor details:** the brochure text and the photo cards differ slightly:
   - Karthika: the text says "Psychologist | School Counsellor", the photo card says "School Counsellor & Teacher".
   - Karthika and Viswa Priya: the text says "Master's Degree in Psychology", the photo cards say "M.Sc. Psychology".
   The site follows the brochure text. Confirm which is correct.
3. **Consent:** confirm each counsellor agrees to their photo and profile being published.

## Preview

Double-click `index.html` to open it in a browser.

## Publishing on GitHub Pages (free)

1. Sign in to GitHub with a **personal** account and create a new **public** repository, for example `haven-website`.
2. Click **uploading an existing file** and drag in everything inside this folder. Click **Commit changes**.
3. Go to **Settings → Pages → Deploy from a branch → main → / (root) → Save**.
4. After a minute or two the site is live at `https://<username>.github.io/haven-website/`.

Optional custom domain (for example `havencounselling.in`): add it in **Settings → Pages → Custom domain**,
tick **Enforce HTTPS**, and point the domain's DNS to GitHub Pages.

If you later add online payments or a booking system, consider Netlify or Cloudflare Pages.
Both are free for commercial sites, and the files move over unchanged.
