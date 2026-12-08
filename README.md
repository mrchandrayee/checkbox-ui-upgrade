# Checkbox UI Upgrade

A responsive, runnable recreation of the checkbox UI shown in the supplied 9.5-second vertical video.

## UI from the video
- Dark/near-black page background.
- Green `CHECKBOX UPGRADE` heading and `HTML | CSS` subtitle.
- Basic Checkbox: white rounded card with a native checkbox and “Stay Signed In”.
- Premium Checkbox: white rounded card with a custom rounded-square checkbox and “Keep Me Logged In”.
- Premium checked state: bright green fill, white checkmark, soft green shadow and a short pop/ripple animation.
- Two compact source-code preview panels and green footer text.

## Functionality
- Both checkboxes toggle independently.
- Native checkbox state and custom premium state are real, keyboard accessible inputs.
- Premium checkbox has visible focus treatment and reduced-motion support.
- Status text announces each state change to assistive technology.
- Responsive layout for narrow and wide screens.

## Run
No dependencies or build step required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Structure
```text
checkbox-ui-upgrade/
├── index.html
├── css/styles.css
├── js/app.js
└── README.md
```

## Source fidelity
The video visibly shows the two checkbox cards, their labels, checked/unchecked states, green premium checkmark animation, and short HTML/CSS code panels. The displayed code is small; this project is a complete working reconstruction of the visible design and interaction, not a byte-for-byte extraction of the original source. The sign-in labels are UI demonstrations only; there is no authentication or persistent login backend.
