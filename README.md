# अभिषेक ♥ रैना — Royal Rajwadi Wedding Invitation

A responsive Hindi wedding invitation website built with React, Vite, Framer Motion and custom CSS.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production-ready website is generated in `dist/`.

## Background music

Browsers block sound until the visitor interacts with the page, so the site opens on a gate screen. Tapping **निमंत्रण खोलें** opens the invitation and starts `public/paulyudin-wedding-wedding-music-574002.mp3`, looping and fading in to 40% volume. The music pauses when the visitor switches tabs or apps and resumes when they come back. The round button at the bottom left mutes and unmutes it.

To use a different track, put the MP3 in `public/` and update `musicSrc` in `src/main.jsx`.

## Invitation details used

- वर: चि० अभिषेक सिंह
- वंश/परिवार: सुपौत्र स्मृतिशेष शैलेन्द्र सिंह चौहान; सुपुत्र श्री संजय सिंह चौहान
- वधू: आयु० रैना सिंह
- वंश/परिवार: सुपौत्री स्मृतिशेष श्री नवाब सिंह तोमर; सुपुत्री श्री बलवीर सिंह तोमर
- द्वारपूजन एवं शुभ विवाह: सोमवार, 07 दिसंबर 2026 — शुभ लग्नानुसार
- केलवा एवं विदाई: मंगलवार, 08 दिसंबर 2026 — प्रातः 09:00 बजे
- बारात प्रस्थान: शंकरपुर बक्शोहिया, पो० परशेहानाथ, जिला सीतापुर — सायं 05:00 बजे
- वधू पक्ष का ग्राम: फिरोजपुर, हरगाँव, सीतापुर
- विनीत: लाखन सिंह चौहान
- संपर्क: 9839032412, 8303824349
- बाल आग्रह: आर्य सिंह

Some printed microtext in the photographed invitation is not sufficiently clear to transcribe confidently. The website avoids guessing those details. The map button opens a Google Maps search for the printed locality, not a verified pin.
