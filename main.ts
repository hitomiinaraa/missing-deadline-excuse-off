// Steady inputs should lead to steady results every time.
import { mkdirSync, writeFileSync } from "node:fs";

const sentence = "Sorry, the deadline was in my context window, but I summarized it into a confident shrug and shipped the shrug.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
