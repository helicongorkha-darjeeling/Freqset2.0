# Freqset website

Sound, lights and artists in Siliguri, booked in three taps on WhatsApp.

## Run it on your computer

```
npm install
npm run dev
```

Then open http://localhost:5173. `npm run build` makes the finished site in `dist/`.

## Put it live on Vercel

1. In Vercel, choose **Add New → Project** and import this GitHub repo.
2. Vercel recognises it as a Vite site: build command `npm run build`, output folder `dist`. Keep those defaults.
3. Press **Deploy**. Every push to `main` updates the live site.

## Fill these in (`src/config.js`)

- **whatsappNumber**: your business number with the country code, digits only, for example `919800000000`. Until it's set, the WhatsApp buttons still open WhatsApp and the customer picks the chat.
- **prices**: the price of each kit for the included hours, the price of each extra hour, and lights, operator, LED screen and artists. Anything left as `null` shows as [PRICE]. Once the numbers are in, the booking card shows the total live as customers change hours and add-ons.
- **showClips**: put `birthday`, `wedding`, `office` and `puja` clips in `public/clips` (an `.mp4` and a `.jpg` cover for each), then set this to `true` to show the "From our events" row.

## Languages

`src/i18n.js` holds English, Hindi, Bengali and Nepali for the header, the hero, the booking card and the tracker phone. Have a native speaker read them before launch. The other sections are in English for now.

## What's where

- `index.html`: the page content
- `src/booker.js`: the three-tap booking card, which writes the WhatsApp message
- `src/story.js`: the scroll story (GSAP ScrollTrigger and Lenis)
- `src/tracker.js`: the live tracker demo
- `src/styles.css`: all the styling
