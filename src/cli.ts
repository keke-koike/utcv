import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { utcv, type UtcvUnit } from "./index.js";

interface CliOptions {
  input?: string;
  unit: UtcvUnit;
  help: boolean;
  version: boolean;
}

export function run(argv: string[] = process.argv.slice(2)): number {
  try {
    const options = parseArgs(argv);

    if (options.help) {
      process.stdout.write(helpText());
      return 0;
    }

    if (options.version) {
      process.stdout.write(`${readVersion()}\n`);
      return 0;
    }

    process.stdout.write(`${utcv(options.input, { unit: options.unit })}\n`);
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`${message}\n`);
    return 1;
  }
}

function parseArgs(argv: string[]): CliOptions {
  let unit: UtcvUnit = "seconds";
  let help = false;
  let version = false;
  const inputs: string[] = [];

  for (const arg of argv) {
    if (arg === "--ms" || arg === "--milliseconds") {
      unit = "milliseconds";
    } else if (arg === "--help" || arg === "-h") {
      help = true;
    } else if (arg === "--version" || arg === "-v") {
      version = true;
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      inputs.push(arg);
    }
  }

  if (inputs.length > 1) {
    throw new Error('Invalid arguments: quote datetime input like "2026/08/08 12:34:56"');
  }

  return {
    input: inputs[0],
    unit,
    help,
    version,
  };
}

function helpText(): string {
  return `Usage:
  utcv
  utcv 2026/08/08
  utcv "2026/08/08 12:34:56"

Options:
  --ms, --milliseconds  Output Unix time in milliseconds
  -h, --help            Show help
  -v, --version         Show version
`;
}

function readVersion(): string {
  const root = dirname(dirname(fileURLToPath(import.meta.url)));
  const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as { version: string };
  return pkg.version;
}

process.exitCode = run();
