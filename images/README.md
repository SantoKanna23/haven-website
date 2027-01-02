# Images: how to replace them

All pictures on the website live in this folder. To use a better photo, **replace the file and keep
exactly the same file name** (including `.jpg`). Both the English and Tamil pages update automatically.
You don't need to edit any code.

```
images/
├── logo.jpg                     Haven logo
├── services/                    One photo per service card
│   ├── individual.jpg
│   ├── student.jpg
│   ├── stress.jpg
│   ├── emotional.jpg
│   ├── relationship.jpg
│   ├── self-awareness.jpg
│   ├── expressive-arts.jpg
│   └── group.jpg
└── team/                        One photo per counsellor
    ├── elizabeth-regina.jpg
    ├── mariesh-rinthiya.jpg
    ├── karthika.jpg
    └── viswa-priya.jpg
```

## What each image is and the recommended size

| File | Where it appears | Shape | Recommended size | Current (from PDF) |
|---|---|---|---|---|
| `logo.jpg` | Top-left of every page, opening section | Square (1:1) | 1000 × 1000 px | 814 × 814 |
| `services/individual.jpg` | Individual Counselling card | Wide (16:9) | 1600 × 900 px | 355 × 153 |
| `services/student.jpg` | Student & Adolescent Support card | Wide (16:9) | 1600 × 900 px | 354 × 154 |
| `services/stress.jpg` | Stress Management card | Wide (16:9) | 1600 × 900 px | 357 × 152 |
| `services/emotional.jpg` | Emotional Well-being Support card | Wide (16:9) | 1600 × 900 px | 365 × 155 |
| `services/relationship.jpg` | Relationship & Interpersonal Guidance card | Wide (16:9) | 1600 × 900 px | 353 × 152 |
| `services/self-awareness.jpg` | Self-awareness & Personal Growth card | Wide (16:9) | 1600 × 900 px | 363 × 155 |
| `services/expressive-arts.jpg` | Expressive Arts Therapy-Based Support card | Wide (16:9) | 1600 × 900 px | 422 × 180 |
| `services/group.jpg` | Group Counselling card | Wide (16:9) | 1600 × 900 px | 393 × 179 |
| `team/elizabeth-regina.jpg` | T. Elizabeth Regina's profile | Portrait (4:5) | 1000 × 1250 px | 215 × 239 |
| `team/mariesh-rinthiya.jpg` | P. Mariesh Rinthiya's profile | Portrait (4:5) | 1000 × 1250 px | 226 × 240 |
| `team/karthika.jpg` | M. Karthika's profile | Portrait (4:5) | 1000 × 1250 px | 217 × 245 |
| `team/viswa-priya.jpg` | S. Viswa Priya's profile | Portrait (4:5) | 1000 × 1250 px | 223 × 246 |

**Any size works.** The website crops each image to fit its frame. The recommended sizes simply look
sharpest. A photo with a different shape is trimmed evenly from the sides. For counsellor photos the
top is kept, so faces stay visible.

## Tips for good results

- **Use the plain photo, without text.** Don't upload the Instagram poster versions: the page already shows the
  name, title and points as text, so the words would appear twice.
- **Counsellor photos:** head and shoulders, face in the upper half, plain or soft background, and
  similar lighting for all four so they look like a set.
- **Keep files small** so the site loads fast on mobile data: aim for **under 300 KB** each.
  Free tool: https://squoosh.app (choose MozJPEG, quality about 75).
- **Format:** `.jpg` is best for photos. If you only have a `.png` or `.webp`, convert it to `.jpg`
  (Squoosh can do this) and keep the original file name.
- **Consent:** use only photos you have permission to publish. Don't use photos of clients.

## Replacing an image on GitHub (after the site is published)

1. Open the repository on github.com and go into `images/`, then `services/` or `team/`.
2. Click **Add file → Upload files**, drag in the new photo **with the same file name**, and click **Commit changes**.
3. The live site updates in about a minute. If the old photo still shows, refresh the page with Ctrl+F5 (Windows) or Cmd+Shift+R (Mac).

## Adding a new counsellor or service

This needs a small change to both HTML pages (`index.html` and `ta/index.html`): copy one existing card and
change the text and image name. Ask whoever maintains the site to do it.
