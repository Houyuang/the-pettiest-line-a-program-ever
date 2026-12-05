import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function fail(message: string): never {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const entryPath = join(here, "entry.txt");

  let bytes: Buffer;
  try {
    bytes = readFileSync(entryPath);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    fail(`Could not read ${entryPath}: ${reason}`);
  }

  if (bytes.length === 0) {
    fail(`Entry file is empty: ${entryPath}`);
  }

  process.stdout.write(bytes);
}

main();
