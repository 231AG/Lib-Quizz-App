import { readFile, writeFile, mkdir, rename } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { selectContent } from "../src/domain/content/bank.mjs";

const [mode, command, ...args] = process.argv.slice(2);
const bank = JSON.parse(await readFile("data/questions.json", "utf8"));
let evidence = [];
if (mode === "public") {
  try {
    evidence = JSON.parse(await readFile("data/approvals.json", "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}
const selected = selectContent(bank, mode, evidence);
await mkdir("generated", { recursive: true });
const target = "generated/" + mode + ".json";
const temp = target + "." + process.pid;
await writeFile(temp, JSON.stringify(selected));
await rename(temp, target);
if (command) {
  const result = spawnSync(
    process.execPath,
    ["node_modules/next/dist/bin/next", command, "--webpack", ...args],
    {
      stdio: "inherit",
      env: {
        ...process.env,
        NEXT_TELEMETRY_DISABLED: "1",
        QUIZ_BUILD_MODE: mode,
      },
    },
  );
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
}
