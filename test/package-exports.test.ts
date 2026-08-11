import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { describe, expect, it } from "vitest";

const execFileAsync = promisify(execFile);

describe("package exports", () => {
  it("supports ESM import by package name", async () => {
    const result = await execFileAsync(process.execPath, [
      "--input-type=module",
      "--eval",
      'import { utcv } from "@utcvjs/utcv"; console.log(typeof utcv);',
    ]);

    expect(result.stdout.trim()).toBe("function");
  });

  it("supports CJS require by package name", async () => {
    const result = await execFileAsync(process.execPath, [
      "--input-type=commonjs",
      "--eval",
      'const { utcv } = require("@utcvjs/utcv"); console.log(typeof utcv);',
    ]);

    expect(result.stdout.trim()).toBe("function");
  });
});
