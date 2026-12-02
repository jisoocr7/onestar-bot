import { mkdirSync, writeFileSync } from "node:fs";

// The review is one line built from two beats, in this order on purpose:
// the compliment first buys goodwill (a real review opens with praise),
// then the complaint lands harder against it, and the landlord line
// closes as the specific, recognisable grievance — the joke needs the
// praise up front to make the neglect sting.
const SETUP =
  "Lovely views, but after three billion years they still haven't fixed the potholes,";
const PUNCHLINE = "and the landlord won't return my calls.";

const LINE = `${SETUP} ${PUNCHLINE}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
