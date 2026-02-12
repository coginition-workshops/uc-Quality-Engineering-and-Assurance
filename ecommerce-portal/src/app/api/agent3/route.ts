import { NextResponse } from "next/server";
import { exec } from "child_process";
import { promisify } from "util";
import path from "path";
import fs from "fs";

const execAsync = promisify(exec);

export async function POST() {
  const projectRoot = process.cwd();
  const filePath = path.join(projectRoot, "tests", "checkout.spec.ts");
  const output: string[] = [];
  const errors: string[] = [];

  output.push("=== Agent 3: Code Modification & Deploy ===\n");
  output.push(`Timestamp: ${new Date().toISOString()}\n`);

  try {
    output.push("--- Step 1: Reading checkout.spec.ts ---\n");
    const originalContent = fs.readFileSync(filePath, "utf-8");
    const originalLines = originalContent.split("\n");
    output.push(`  Original file: ${originalLines.length} lines\n`);

    output.push("--- Step 2: Removing targeted code block ---\n");
    output.push("  Removing: test.describe wrapper");
    output.push("  Removing: test.beforeEach block (homePage.goto + addProductToCart)");

    const linesToRemove = [
      'test.describe("Checkout Feature", () => {',
      "test.beforeEach(async ({ page }) => {",
      "const homePage = new HomePage(page);",
      "await homePage.goto();",
      "await homePage.addProductToCart(1);",
    ];

    let removedCount = 0;
    const newLines: string[] = [];
    let insideBeforeEach = false;
    let skipDescribeClose = false;

    for (let i = 0; i < originalLines.length; i++) {
      const trimmed = originalLines[i].trim();

      if (trimmed === 'test.describe("Checkout Feature", () => {') {
        removedCount++;
        skipDescribeClose = true;
        output.push(`  Line ${i + 1}: Removed test.describe wrapper`);
        continue;
      }

      if (trimmed === "test.beforeEach(async ({ page }) => {") {
        insideBeforeEach = true;
        removedCount++;
        output.push(`  Line ${i + 1}: Removed beforeEach start`);
        continue;
      }

      if (insideBeforeEach) {
        if (trimmed === "});") {
          insideBeforeEach = false;
          removedCount++;
          output.push(`  Line ${i + 1}: Removed beforeEach closing`);
          continue;
        }
        const isTargetLine = linesToRemove.some((l) => trimmed === l);
        if (isTargetLine) {
          removedCount++;
          output.push(`  Line ${i + 1}: Removed: ${trimmed}`);
          continue;
        }
      }

      if (skipDescribeClose && i === originalLines.length - 2 && trimmed === "});") {
        removedCount++;
        output.push(`  Line ${i + 1}: Removed describe closing bracket`);
        continue;
      }

      if (skipDescribeClose && !insideBeforeEach && originalLines[i].startsWith("  ")) {
        newLines.push(originalLines[i].substring(2));
      } else {
        newLines.push(originalLines[i]);
      }
    }

    output.push(`\n  Total lines removed: ${removedCount}`);

    output.push("\n--- Step 3: Writing modified file ---\n");
    const newContent = newLines.join("\n");
    fs.writeFileSync(filePath, newContent, "utf-8");
    const newLineCount = newContent.split("\n").length;
    output.push(`  New file: ${newLineCount} lines (was ${originalLines.length})`);

    output.push("\n--- Step 4: Committing changes ---\n");
    try {
      await execAsync(`git add tests/checkout.spec.ts`, {
        cwd: projectRoot,
        timeout: 10000,
      });
      const { stdout: commitOut } = await execAsync(
        `git commit -m "agent3: remove beforeEach block from checkout.spec.ts"`,
        { cwd: projectRoot, timeout: 10000 }
      );
      output.push(`  ${commitOut.trim()}`);
    } catch (commitErr: unknown) {
      const err = commitErr as { message?: string };
      output.push(`  Commit: ${err.message || "No changes to commit"}`);
    }

    output.push("\n--- Step 5: Pushing to remote ---\n");
    try {
      const { stdout: branchOut } = await execAsync(`git rev-parse --abbrev-ref HEAD`, {
        cwd: projectRoot,
        timeout: 5000,
      });
      const branch = branchOut.trim();
      const { stdout: pushOut, stderr: pushErr } = await execAsync(
        `git push origin ${branch} 2>&1`,
        { cwd: projectRoot, timeout: 30000 }
      );
      output.push(`  Pushed to branch: ${branch}`);
      output.push(`  ${(pushOut + pushErr).trim()}`);
    } catch (pushErr: unknown) {
      const err = pushErr as { message?: string; stdout?: string; stderr?: string };
      output.push(`  Push output: ${(err.stdout || "") + (err.stderr || "")}`);
      errors.push("Push may have failed - check output");
    }

    output.push("\n\n=== MODIFICATION SUMMARY ===\n");
    output.push(`File modified: tests/checkout.spec.ts`);
    output.push(`Lines removed: ${removedCount}`);
    output.push(`Removed blocks:`);
    output.push(`  - test.describe("Checkout Feature") wrapper`);
    output.push(`  - test.beforeEach (HomePage goto + addProductToCart)`);
    output.push(`Status: ${errors.length === 0 ? "CHANGES PUSHED SUCCESSFULLY" : "COMPLETED WITH WARNINGS"}`);

    return NextResponse.json({
      success: errors.length === 0,
      output: output.join("\n"),
      summary: {
        total: removedCount,
        passed: removedCount,
        failed: errors.length,
        errors,
      },
    });
  } catch (err: unknown) {
    const error = err as { message?: string };
    errors.push(error.message || "Unknown error");
    output.push(`\nERROR: ${error.message}`);

    return NextResponse.json({
      success: false,
      output: output.join("\n"),
      summary: {
        total: 1,
        passed: 0,
        failed: 1,
        errors,
      },
    });
  }
}
