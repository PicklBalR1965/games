# Camp Curiosity Games

The games hub for Camp Curiosity: one page with a card and a Play button for every game.

**Live site:** https://games.campcuriosity.com

## Add or change a game

Open [`games.js`](games.js). It is the only file you need to edit. Each game is one block:

```js
{
  name: "Fishing",
  blurb: "Cast a line at the camp pond and see what bites.",
  url: "https://fishing.campcuriosity.com",
  image: "images/fishing.svg",
  color: "pink",
  status: "soon"
},
```

- `status: "live"` shows a Play button. `status: "soon"` shows "Coming soon" and turns the button off.
- `color` can be red, orange, yellow, green, teal, blue, purple or pink.
- Put the picture in the `images` folder. 800 x 500 pixels works best.
- Cards appear in the same order as the list.

Every new Camp Curiosity game gets a block here.

## Hosting

Static site on GitHub Pages from the `main` branch root. No build step.

- `CNAME` holds the custom domain, `games.campcuriosity.com`.
- `.nojekyll` tells GitHub Pages to serve the files as they are.
