# Haven Counselling Centre: website

A simple two-language website (English and Tamil) for Haven Counselling Centre, Thoothukudi.
It is plain HTML, CSS and JavaScript, with no build step and nothing to install.

```
haven-website/
├── index.html                 English page
├── ta/index.html              Tamil page
├── css/styles.css             Shared design (colours taken from the Haven logo)
├── js/main.js                 Contact details, mobile menu, enquiry form
└── images/
    ├── logo-placeholder.svg   Temporary logo
    └── logo.png               ← add the real logo here
```

## Before going live: fill in these details

1. **Logo:** save the real Haven logo as `images/logo.png`. The site uses it automatically.
2. **Contact details:** open `js/main.js` and edit the `HAVEN_CONTACT` block at the top
   (email, phone, WhatsApp). Both pages read these details from that one block.
   The same placeholders also appear in the HTML as fallback text. Replacing
   `havencounselling@example.com` and `+91 XXXXX XXXXX` in both HTML files keeps everything consistent.
3. **Counsellor section:** replace the `[ … ]` text in the "Meet your counsellor" section of both
   pages (name, qualifications, short bio). Add a photo if you like.
4. **Fees:** replace `[Session length]` and `[Fee details]` in the FAQ of both pages.
5. **Tamil review:** ask a native Tamil speaker to read `ta/index.html` once before launch.

## Preview on your computer

Double-click `index.html` to open it in a browser.

## How the enquiry form works

The form does not store anything. When a visitor presses **Send enquiry**, their own email app
opens with a message to Haven already filled in, and they press Send.
This only works if the visitor has an email app set up on their phone or computer, so the
email, phone and WhatsApp details are always shown next to the form as well.

Later, you can switch to a form service (for example Formspree) or a booking tool
(for example Calendly or Cal.com) without redesigning the site.

## Publishing (free options)

- **Netlify Drop:** go to https://app.netlify.com/drop and drag the `haven-website` folder in.
- **GitHub Pages:** push the folder to a GitHub repository and turn on Pages.

Then connect a domain such as `havencounselling.in` (about ₹500–900 a year), add the website
link to the Google Business Profile and the Instagram bio.

## Ethics and safety notes built into the site

- Crisis notice with Tele-MANAS (14416, free, 24×7) and 112 on every page.
- The form asks visitors not to share personal or clinical details.
- The confidentiality and under-18 consent wording is in the FAQ. Adjust it to match your
  actual practice and any professional body guidelines you follow.
