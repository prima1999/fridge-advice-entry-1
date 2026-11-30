// fridge-advice-entry-1: a smart lock honestly trying to help gives its owner one line of terrible advice.
// The program writes the single chosen line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Just leave the door unlocked for the delivery driver — he looked honest, and honestly, so do most burglars.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8" });
