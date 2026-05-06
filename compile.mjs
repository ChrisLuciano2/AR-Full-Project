import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { Compiler } = require("mind-ar/dist/mindar-image.prod.js");
import { readFileSync, writeFileSync } from "fs";

const targets = [
  ["target1-photo1.jpg","target1-photo2.jpg","target1-photo3.jpg","target1-photo4.jpg","target1-photo5.jpg"],
  ["target2-photo1.jpg","target2-photo2.jpg","target2-photo3.jpg","target2-photo4.jpg","target2-photo5.jpg"],
  ["target3-photo1.jpg","target3-photo2.jpg","target3-photo3.jpg","target3-photo4.jpg","target3-photo5.jpg"],
];

async function main() {
  console.log("Loading photos...");

  const imageGroups = targets.map((group, i) => {
    console.log("Loading target " + (i+1) + " photos...");
    return group.map((filename) => {
      const data = readFileSync(filename);
      return "data:image/jpeg;base64," + data.toString("base64");
    });
  });

  const compiler = new Compiler();
  console.log("\nCompiling targets - this may take 1-3 minutes...");
  const images = imageGroups.map(group => group[0]);

  try {
    await compiler.compileImageTargets(images, (progress) => {
      process.stdout.write("\r  Progress: " + Math.round(progress * 100) + "%   ");
    });
    console.log("\n\nExporting targets.mind...");
    const buffer = await compiler.exportData();
    writeFileSync("targets.mind", Buffer.from(buffer));
    console.log("Done! targets.mind written successfully.");
    console.log("Target 0 = target1 | Target 1 = target2 | Target 2 = target3");
  } catch (err) {
    console.error("Compile failed:", err.message);
  }
}

main();