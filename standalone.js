import { readFileSync, writeFileSync } from "node:fs";

const page = readFileSync("dist/index.html", "utf8");
const standalone = page.replace(
  /<script type="module" crossorigin src="\/([^"]+)"><\/script>/,
  (_, path) => `<script type="module">${readFileSync("dist/" + path, "utf8")}</script>`,
);
if (standalone === page) throw new Error("Could not inline the game bundle");
writeFileSync("dist/Courier.html", standalone);
