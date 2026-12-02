import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Lovely views, but after three billion years they still haven't fixed the potholes, and the landlord won't return my calls.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
