import { mkdirSync, writeFileSync } from "node:fs";

// Museum of the Year 3000 — one deadpan museum label, written to /output/entry.txt.
// The label: a CAPTCHA. In the year 3000 the curators misread it as a ritual
// in which humans proved their humanity to machines by identifying traffic
// lights — true, absurd, and straight-faced, with the laugh inside the line.
const label =
  "CAPTCHA, c. 2024. To prove they were human, visitors identified traffic lights for the machines that would replace them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", label, "utf8");
