import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { promisify } from "node:util";
import { describe, expect, it } from "vitest";

const execFileAsync = promisify(execFile);

async function runCli(args: string[]) {
  return execFileAsync(process.execPath, ["dist/cli.js", ...args], {
    cwd: process.cwd(),
  });
}

describe("cli", () => {
  it("prints help", async () => {
    const result = await runCli(["--help"]);
    expect(result.stdout).toContain("Usage:");
    expect(result.stdout).toContain("--milliseconds");
    expect(result.stderr).toBe("");
  });

  it("prints version", async () => {
    const pkg = JSON.parse(await readFile("package.json", "utf8")) as { version: string };
    const result = await runCli(["--version"]);
    expect(result.stdout.trim()).toBe(pkg.version);
    expect(result.stderr).toBe("");
  });

  it("prints seconds for date input", async () => {
    const result = await runCli(["2026/08/08"]);
    expect(result.stdout.trim()).toMatch(/^\d+$/);
    expect(result.stderr).toBe("");
  });

  it("prints milliseconds with --ms", async () => {
    const result = await runCli(["--ms", "2026/08/08"]);
    expect(result.stdout.trim()).toMatch(/^\d+$/);
    expect(result.stdout.trim().length).toBeGreaterThan(10);
    expect(result.stderr).toBe("");
  });

  it("accepts quoted datetime as one argument", async () => {
    const result = await runCli(["2026/08/08 12:34:56"]);
    expect(result.stdout.trim()).toMatch(/^\d+$/);
    expect(result.stderr).toBe("");
  });

  it("rejects unquoted datetime arguments", async () => {
    await expect(runCli(["2026/08/08", "12:34:56"])).rejects.toMatchObject({
      code: 1,
      stderr: 'Invalid arguments: quote datetime input like "2026/08/08 12:34:56"\n',
    });
  });
});
