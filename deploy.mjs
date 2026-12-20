// Builds the card into dist/ for testing: copy dist/jk-bms-battery-card.js into the Home Assistant config by hand
// (to /config/www/community/jk-bms-battery-card/) and use the resource URL printed here.
// Usage: npm run deploy
import { execSync } from "node:child_process";

execSync("node build.mjs", { stdio: "inherit" });
console.log("\nBuilt: dist/jk-bms-battery-card.js");
console.log("Copy it to /config/www/community/jk-bms-battery-card/ in Home Assistant, then use the resource URL:");
console.log("/local/community/jk-bms-battery-card/jk-bms-battery-card.js?v=" + Date.now());
