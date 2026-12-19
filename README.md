# Glade Day (Whistler guide)

Mobile ski-day plan for Whistler Blackcomb. Plan tab: conditions, lift check, timeline of stops. Map tab: the trail map with the day's routes drawn on it.

## Edit the plan

- `src/data/stops.js`: the stops (times, names, directions, map position).
- `src/data/routes.js`: the lines drawn on the map, in trail-map points (1728 x 850).
- `src/data/lifts.js`: the lifts in the lift check.
- `src/data/sections.js`: colours, section names, zoom boxes.
- Hero text, "First moves" and the safety notes are in `index.html`.

## Run

```sh
npm install
npm run dev      # prints a Network URL you can open on your phone (same wifi)
npm run build    # outputs dist/
```

## Offline

`public/sw.js` saves the page, map and fonts on the first visit, so the app opens with no signal after that. Each person needs to open the link once while online. On iPhone: Share → Add to Home Screen for an app icon.

After changing anything, redeploy; phones pick the new version up on the second open while online.

## Deploy to Netlify

`netlify.toml` already sets the build command (`npm run build`) and publish folder (`dist`).

- No git: `npm run build`, then drag `dist/` onto https://app.netlify.com/drop.
- Git: push this folder to a repo, then "Add new site → Import an existing project" in Netlify.
- CLI: `npx netlify-cli deploy --build --prod`.

## Structure

```
index.html     page markup
public/        map.jpg (trail map), favicon, web app manifest
src/
  main.js      start-up
  state.js     lift choices (saved on the phone), selected stop
  tabs.js      Plan / Map tabs
  data/        stops, routes, lifts, sections
  plan/        liftCheck, timeline
  map/         overlay (SVG routes + pins), panZoom, selection (chips + sheet)
  utils/       dom helpers
  styles/      base, header, plan, map
```
