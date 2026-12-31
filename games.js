/*
  CAMP CURIOSITY GAMES LIST
  -------------------------
  This is the only file you edit to add, remove or change a game.
  The cards on the home page appear in the same order as this list.

  To add a game, copy one block (from { to },) and change:
    name    The big title on the card.
    blurb   One short line about the game.
    url     The link the Play button opens.
    image   A picture in the images folder (800 x 500 works best).
    color   The card's accent color: red, orange, yellow, green, teal, blue, purple or pink.
    status  "live" shows a Play button. "soon" shows "Coming soon" and turns the button off.

  When a "soon" game goes live, change its status to "live". That is all.
*/
window.CAMP_GAMES = [
  {
    name: "Campus Drive",
    blurb: "Drive a car, tractor or golf cart around camp and find the gold stars.",
    url: "https://drive.campcuriosity.com",
    image: "images/campus-drive.jpg",
    color: "yellow",
    status: "live"
  },
  {
    name: "Home Run Derby",
    blurb: "Tap to swing and launch home runs over the wall.",
    url: "https://homerun.campcuriosity.com",
    image: "images/home-run-derby.jpg",
    color: "red",
    status: "live"
  },
  {
    name: "Archery",
    blurb: "Pull back, aim and let the arrow fly at targets and balloons.",
    url: "https://archery.campcuriosity.com",
    image: "images/archery.jpg",
    color: "orange",
    status: "live"
  },
  {
    name: "Golf",
    blurb: "Play 9 holes of mini golf or hit a bucket on the driving range.",
    url: "https://golf.campcuriosity.com",
    image: "images/golf.jpg",
    color: "green",
    status: "live"
  },
  {
    name: "Boats",
    blurb: "Steer RC boats on the pool and pond, or speedboats on Lake Galena.",
    url: "https://boat.campcuriosity.com",
    image: "images/boats.jpg",
    color: "teal",
    status: "live"
  },
  {
    name: "Campus Tour",
    blurb: "Fly an RC plane from Doylestown Airport over camp.",
    url: "https://fly.campcuriosity.com",
    image: "images/campus-tour.jpg",
    color: "blue",
    status: "live"
  },
  {
    name: "Fishing",
    blurb: "Cast a line at the camp pond and see what bites.",
    url: "https://fishing.campcuriosity.com",
    image: "images/fishing.jpg",
    color: "pink",
    status: "live"
  },
  {
    name: "Wagons to Willamette",
    blurb: "Lead your wagon party west on the Oregon Trail.",
    url: "https://trail.campcuriosity.com",
    image: "https://raw.githubusercontent.com/PicklBalR1965/oregon-trail/main/img/share.png",
    color: "orange",
    status: "live"
  }
];
