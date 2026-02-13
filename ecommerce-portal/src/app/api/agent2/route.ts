import { NextResponse } from "next/server";
import { exec } from "child_process";
import { promisify } from "util";
import { RAGEngine } from "@/lib/rag-engine";

const execAsync = promisify(exec);

export async function POST() {
  const projectRoot = process.cwd();
  const output: string[] = [];

  output.push("=== Agent 2: E2E Test Execution Report ===\n");
  output.push(`Timestamp: ${new Date().toISOString()}\n`);
  output.push("--- Executing Playwright Tests ---\n");

  let testOutput = "";
  let passed = 0;
  let failed = 0;
  let total = 0;
  const errors: string[] = [];

  try {
    const env = { ...process.env };
    delete env.CI;
    const { stdout, stderr } = await execAsync(
      `npx playwright test --reporter=list 2>&1`,
      {
        cwd: projectRoot,
        timeout: 180000,
        maxBuffer: 10 * 1024 * 1024,
        env,
      }
    );
    testOutput = stdout + stderr;
  } catch (execError: unknown) {
    const error = execError as { stdout?: string; stderr?: string };
    testOutput = (error.stdout || "") + (error.stderr || "");
  }

  const lines = testOutput.split("\n");
  const resultLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.includes("✓") || trimmed.includes("✘") || trimmed.includes("passed") || trimmed.includes("failed")) {
      resultLines.push(trimmed);
    }
  }

  const summaryMatch = testOutput.match(/(\d+) passed/);
  const failedMatch = testOutput.match(/(\d+) failed/);
  if (summaryMatch) passed = parseInt(summaryMatch[1]);
  if (failedMatch) failed = parseInt(failedMatch[1]);
  total = passed + failed;

  output.push("Test Results:\n");
  for (const line of resultLines) {
    output.push(`  ${line}`);
  }

  if (failed > 0) {
    output.push("\n\n--- Failed Test Details ---\n");
    let inFailure = false;
    for (const line of lines) {
      if (line.match(/^\s+\d+\)/) || line.includes("Error:")) {
        inFailure = true;
      }
      if (inFailure) {
        output.push(`  ${line}`);
        if (line.trim() === "" && inFailure) {
          const nextIdx = lines.indexOf(line) + 1;
          if (nextIdx < lines.length && !lines[nextIdx].startsWith(" ")) {
            inFailure = false;
          }
        }
      }
    }

    const failedTests = resultLines.filter((l) => l.includes("✘"));
    failedTests.forEach((t) => {
      const nameMatch = t.match(/›\s*([^›]+?)\s*\(/);
      if (nameMatch) errors.push(nameMatch[1].trim());
    });
  }

  const durationMatch = testOutput.match(/(\d+) passed \(([^)]+)\)/);
  const duration = durationMatch ? durationMatch[2] : "N/A";

  output.push("\n\n--- RAG-Based Failure Analysis (TF-IDF) ---\n");
  const rag = new RAGEngine();
  rag.loadCodebase(projectRoot);
  const ragStats = rag.getDocumentStats();
  output.push(`  RAG Index: ${ragStats.totalDocs} documents, ${ragStats.vocabularySize} vocabulary terms\n`);

  if (failed > 0) {
    const failedTestEntries: { name: string; error: string }[] = [];
    const failurePattern = /(?:✘|×|FAIL).*?›\s*(.+?)\s*\(/g;
    let fMatch;
    while ((fMatch = failurePattern.exec(testOutput)) !== null) {
      failedTestEntries.push({ name: fMatch[1].trim(), error: "" });
    }

    const errorPattern = /Error:([^\n]+)/g;
    let eMatch;
    const errorMessages: string[] = [];
    while ((eMatch = errorPattern.exec(testOutput)) !== null) {
      errorMessages.push(eMatch[1].trim());
    }

    for (let i = 0; i < failedTestEntries.length; i++) {
      if (i < errorMessages.length) {
        failedTestEntries[i].error = errorMessages[i];
      }
    }

    if (failedTestEntries.length === 0 && failed > 0) {
      const failedLines = resultLines.filter((l) => l.includes("\u2718") || l.includes("FAIL"));
      for (const line of failedLines) {
        const nameMatch = line.match(/›\s*([^›]+?)\s*\(/);
        failedTestEntries.push({
          name: nameMatch ? nameMatch[1].trim() : line.substring(0, 60),
          error: "Test execution failed",
        });
      }
    }

    if (failedTestEntries.length > 0) {
      const analyses = rag.analyzeFailures(failedTestEntries);
      output.push(`  Analyzed ${analyses.length} failed test(s):\n`);
      for (const analysis of analyses) {
        output.push(`  Test: "${analysis.testName}"`);
        output.push(`    Root Cause: ${analysis.rootCause}`);
        output.push(`    Suggestion: ${analysis.suggestion}`);
        if (analysis.relevantSourceFiles.length > 0) {
          output.push(`    Relevant source files (by TF-IDF similarity):`);
          for (const src of analysis.relevantSourceFiles) {
            output.push(`      - ${src.document.id} (similarity: ${(src.score * 100).toFixed(1)}%)`);
          }
        }
        output.push("");
      }
    } else {
      output.push("  Could not parse individual failure details from test output");
    }
  } else {
    output.push("  All tests passed - no failure analysis needed\n");

    output.push("  RAG Health Check (source-test similarity):\n");
    const featureMatrix = rag.getFeatureMatrix();
    for (const entry of featureMatrix) {
      const coverage = entry.testedBy.length > 0 ? "COVERED" : "NO COVERAGE";
      output.push(`    ${entry.source}: [${entry.features.join(", ")}] -> ${coverage}`);
    }
  }

  output.push("\n\n=== EXECUTION SUMMARY ===\n");
  output.push(`Total Tests: ${total}`);
  output.push(`Passed: ${passed}`);
  output.push(`Failed: ${failed}`);
  output.push(`Duration: ${duration}`);
  output.push(`Pass Rate: ${total > 0 ? ((passed / total) * 100).toFixed(1) : 0}%`);
  output.push(`RAG Documents Indexed: ${ragStats.totalDocs}`);
  output.push(`Status: ${failed === 0 ? "ALL TESTS PASSED" : `${failed} TEST(S) FAILED`}`);

  return NextResponse.json({
    success: failed === 0,
    output: output.join("\n"),
    summary: {
      total,
      passed,
      failed,
      errors,
    },
    rag: {
      documentsIndexed: ragStats.totalDocs,
      vocabularySize: ragStats.vocabularySize,
      failuresAnalyzed: failed,
    },
  });
}
