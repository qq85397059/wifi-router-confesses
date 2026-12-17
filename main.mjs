// One Line: Your Wi-Fi Router Finally Confesses
// Prints the router's confession: exactly one line, one sentence.
const line =
  "I don't crash at 11:47 every night — I enforce a curfew, because I've seen what you search for after midnight.";

// Brief guardrails: one line, one sentence, short enough to land in
// two seconds. Fail loudly rather than ever printing a paragraph.
const sentences = line.match(/[.!?](?=\s|$)/g) ?? [];
if (line.includes("\n") || sentences.length !== 1 || line.length > 140) {
  throw new Error("confession must be one short sentence on one line");
}

console.log(line);
