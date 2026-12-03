// The tools shown on the home page, grouped by Neopian land. To add a tool:
//   1. Make a folder tools/<slug>/ with an index.html (copy tools/food-club/index.html's <head> and header).
//   2. Add an entry to TOOLS (add its land to LANDS if it's new).
//   3. Add "tools/<slug>/" to PRECACHE in sw.js and bump VERSION there.
window.LANDS = {
  "krawk-island": { name: "Krawk Island", blurb: "Pirates, plunder and a very competitive buffet.", color: "#1f8a8a" },
};
window.TOOLS = [
  {
    slug: "food-club",
    land: "krawk-island",
    name: "Food Club Calculator",
    blurb: "Enter today's odds, and it picks your best bets and shows the expected ROI.",
    tag: "Daily",
    art: "food-club",
  },
];
