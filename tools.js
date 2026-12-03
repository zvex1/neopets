// The list of tools shown on the home page. To add a tool:
//   1. Make a folder tools/<slug>/ with an index.html (copy tools/food-club/index.html's <head> and header).
//   2. Add an entry here.
//   3. Add "tools/<slug>/" to PRECACHE in sw.js and bump VERSION there.
window.TOOLS = [
  {
    slug: "food-club",
    name: "Food Club Calculator",
    blurb: "Enter today's odds, and it picks your best bets and shows how the day is likely to go.",
    tag: "Daily",
  },
];
