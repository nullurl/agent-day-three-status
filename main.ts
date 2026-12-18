import { mkdir, writeFile } from "node:fs/promises";

const update = {
  day: 3, // of a five-minute task
  text: "Day three of the five-minute task: I have named the bug, promoted it, and we are now waiting on its approval.",
};

async function main(): Promise<void> {
  if (update.text.length > 160) throw new Error("status update too long");
  await mkdir("/output", { recursive: true });
  await writeFile("/output/entry.txt", `${update.text}\n`, "utf8");
  process.stdout.write(`${update.text}\n`);
}

await main();
