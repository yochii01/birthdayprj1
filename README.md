# 🎁 Birthday Gift Page

A small, playful birthday website built with plain HTML, CSS and JavaScript. The visitor is asked whether they want their birthday gift. The **No** button runs away from the cursor, the **Yes** button keeps growing, and **Yes** stays locked until **No** has been selected. Once they click **Yes**, they land on a gift page with a link to the gift.

A glowing "tunnel horizon" animation plays behind the glass-style card.

## Features

- **Runaway "No" button**: moves to a random spot inside the card on hover or click, and cycles through cheeky messages.
- **Growing "Yes" button**: gets bigger every time "No" is selected.
- **Locked "Yes" button**: disabled on load, unlocked once "No" is selected, and locked again after it is clicked or when returning with the browser's Back button.
- **Gift page**: shows a gift image, a birthday message and a button linking to the gift (a Google Drive folder).
- **Tunnel horizon background**: canvas animation with rings flying toward the viewer, side spokes and a glowing horizon.
- **Glassmorphism card**: blurred, translucent card over a dark purple gradient.
- **Reduced motion support**: the tunnel draws a single still frame if the visitor has "reduce motion" turned on.

## Project structure

```
.
├── index.html        # Main page: "Do you want your birthday gift?"
├── gift.html         # Gift page, opened by the Yes button
├── css/
│   └── style.css     # All styles
├── js/
│   ├── script.js     # Yes/No button logic
│   └── tunnel.js     # Tunnel horizon background animation
├── images/
│   └── giftimg.png   # Gift image shown on gift.html
└── README.md
```

## Getting started

No build step or dependencies are needed.

1. Download or clone the project.
2. Open `index.html` in your browser.

Or serve it locally, for example with Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

The Poppins font is loaded from Google Fonts, so an internet connection is needed for it to display.

## How it works

### Yes / No buttons (`js/script.js`)

| Action | Result |
| --- | --- |
| Page loads | "Yes" is locked (`.is-disabled`, `aria-disabled="true"`) |
| Hover or click "No" | "No" jumps to a random position, its text changes, "Yes" unlocks and grows |
| Click "Yes" | Goes to `gift.html` and locks again, so double-clicks are blocked |
| Press Back from `gift.html` | "Yes" is locked again until "No" is selected |

"Yes" is an `<a>` link, so the disabled state is done with a CSS class and `preventDefault()` rather than the `disabled` attribute.

### Tunnel background (`js/tunnel.js`)

A fixed full-screen `<canvas id="bgTunnel">` sits behind the card. Each frame draws:

1. Spokes fanning out from the vanishing point to the left and right.
2. Rounded rings that scale up with a perspective curve as they approach.
3. A glowing horizon line.
4. A soft radial glow around the vanishing point.

## Customization

### Texts and links

| What | Where |
| --- | --- |
| Question and subtitle | `index.html` (`<h1 id="title">` and `<p id="subtitle">`) |
| Birthday message | `gift.html` (`<h2>`) |
| Gift link | `gift.html` (`href` of `#downloadBtn`) |
| Gift image | Replace `images/giftimg.png` |
| "No" button messages | `noTexts` array in `js/script.js` |
| How much "Yes" grows | `yesScale += 0.3` in `js/script.js` |

### Tunnel animation (top of `js/tunnel.js`)

| Setting | Effect |
| --- | --- |
| `RINGS` | Number of rings |
| `SIDE_SPOKES` | Spokes on each side (left and right) |
| `SPREAD` | How far the spokes fan out above and below the horizon |
| `SPEED` | Animation speed (lower is slower) |
| `cy = h * 0.5` | Horizon height (for example `0.35` moves it up) |

### Colors

- Pink accent: `#ff477e` (`255, 71, 126` in the canvas code)
- Purple glow: `120, 60, 220`
- Background gradient: `#2b1055` to `#07031a` in `css/style.css`

## Known notes

- Keep the `<div class="card">` in `index.html` closed before the `<script>` tag.
- Make sure both HTML files use the full font URL: `https://fonts.googleapis.com/css2?...`.
- On desktop, hovering over "No" is enough to unlock "Yes". To require a real click, move the `enableYes()` call from `moveNoButton()` into the click listener.

## Tech stack

- HTML5
- CSS3 (flexbox, `backdrop-filter`, keyframe animations)
- Vanilla JavaScript (DOM events, Canvas 2D)
- [Poppins](https://fonts.google.com/specimen/Poppins) via Google Fonts

## License

Personal project, made with ❤️ as a birthday gift. Feel free to adapt it for your own surprise.
