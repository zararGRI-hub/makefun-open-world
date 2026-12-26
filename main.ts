import { cpSync, mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output/game", { recursive: true });
mkdirSync("/output/screenshots", { recursive: true });
cpSync("game", "/output/game", { recursive: true });
cpSync("screenshots", "/output/screenshots", { recursive: true });
writeFileSync("/output/dossier.json", JSON.stringify({
  title: "Emberfall Isle",
  genre: "open world courier adventure",
  world: "4200x3000 procedural island, 7 named landmarks, road network",
  features: ["quest chain of 5 deliveries","horse vehicle","minimap and full map","golden route guidance","minimap/full-map","day-bright terrain biomes"],
  controls: "WASD move, Shift run, E interact/mount, M map"
}, null, 2));
console.log("Emberfall Isle written to /output");
