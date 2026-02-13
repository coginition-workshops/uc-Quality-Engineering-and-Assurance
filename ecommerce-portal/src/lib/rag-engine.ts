import fs from "fs";
import path from "path";

export interface Document {
  id: string;
  content: string;
  type: "source" | "test" | "page-object" | "fixture" | "config";
  filePath: string;
  features: string[];
}

interface TFIDFVector {
  [term: string]: number;
}

interface SimilarityResult {
  document: Document;
  score: number;
}

export interface CoverageGap {
  sourceFile: string;
  feature: string;
  description: string;
  severity: "high" | "medium" | "low";
}

export interface FailureAnalysis {
  testName: string;
  errorMessage: string;
  relevantSourceFiles: SimilarityResult[];
  rootCause: string;
  suggestion: string;
}

const STOP_WORDS = new Set([
  "the", "a", "an", "is", "are", "was", "were", "be", "been", "being",
  "have", "has", "had", "do", "does", "did", "will", "would", "could",
  "should", "may", "might", "shall", "can", "need", "dare", "ought",
  "used", "to", "of", "in", "for", "on", "with", "at", "by", "from",
  "as", "into", "through", "during", "before", "after", "above", "below",
  "between", "out", "off", "over", "under", "again", "further", "then",
  "once", "here", "there", "when", "where", "why", "how", "all", "each",
  "every", "both", "few", "more", "most", "other", "some", "such", "no",
  "not", "only", "own", "same", "so", "than", "too", "very", "just",
  "because", "but", "and", "or", "if", "while", "this", "that", "these",
  "those", "it", "its", "import", "from", "const", "let", "var", "return",
  "function", "class", "new", "true", "false", "null", "undefined",
]);

function tokenize(text: string): string[] {
  return text
    .replace(/[{}()\[\];:,.<>!=+\-*/&|^~?@#$%`'"\\]/g, " ")
    .replace(/\b(async|await|export|default)\b/g, " ")
    .toLowerCase()
    .split(/\s+/)
    .filter((token) => token.length > 2 && !STOP_WORDS.has(token) && !/^\d+$/.test(token));
}

function extractFeatures(content: string, type: Document["type"]): string[] {
  const features: string[] = [];

  if (type === "source") {
    if (content.includes("addToCart") || content.includes("useCart")) features.push("cart");
    if (content.includes("search") || content.includes("filter")) features.push("search");
    if (content.includes("checkout") || content.includes("handleSubmit")) features.push("checkout");
    if (content.includes("product") || content.includes("ProductCard")) features.push("product");
    if (content.includes("validate") || content.includes("errors")) features.push("validation");
    if (content.includes("order") || content.includes("orderPlaced")) features.push("order");
    if (content.includes("quantity") || content.includes("increment")) features.push("quantity");
    if (content.includes("totalPrice") || content.includes("toFixed")) features.push("pricing");
    if (content.includes("clearCart")) features.push("clear-cart");
    if (content.includes("data-testid")) features.push("testable");
  }

  if (type === "test" || type === "page-object") {
    if (content.includes("cart") || content.includes("Cart")) features.push("cart");
    if (content.includes("search") || content.includes("Search")) features.push("search");
    if (content.includes("checkout") || content.includes("Checkout")) features.push("checkout");
    if (content.includes("product") || content.includes("Product")) features.push("product");
    if (content.includes("validation") || content.includes("error")) features.push("validation");
    if (content.includes("order") || content.includes("Order")) features.push("order");
    if (content.includes("quantity") || content.includes("qty")) features.push("quantity");
    if (content.includes("price") || content.includes("total")) features.push("pricing");
    if (content.includes("navigate") || content.includes("goto")) features.push("navigation");
    if (content.includes("beforeEach") || content.includes("beforeAll")) features.push("setup");
    if (content.includes("addProductToCart")) features.push("cart-setup");
  }

  return [...new Set(features)];
}

function computeTF(tokens: string[]): TFIDFVector {
  const tf: TFIDFVector = {};
  const total = tokens.length;
  if (total === 0) return tf;
  for (const token of tokens) {
    tf[token] = (tf[token] || 0) + 1;
  }
  for (const term in tf) {
    tf[term] = tf[term] / total;
  }
  return tf;
}

function computeIDF(documents: string[][]): TFIDFVector {
  const idf: TFIDFVector = {};
  const N = documents.length;
  const df: TFIDFVector = {};

  for (const doc of documents) {
    const seen = new Set<string>();
    for (const token of doc) {
      if (!seen.has(token)) {
        df[token] = (df[token] || 0) + 1;
        seen.add(token);
      }
    }
  }

  for (const term in df) {
    idf[term] = Math.log(N / df[term]) + 1;
  }

  return idf;
}

function computeTFIDF(tf: TFIDFVector, idf: TFIDFVector): TFIDFVector {
  const tfidf: TFIDFVector = {};
  for (const term in tf) {
    if (idf[term]) {
      tfidf[term] = tf[term] * idf[term];
    }
  }
  return tfidf;
}

function cosineSimilarity(vecA: TFIDFVector, vecB: TFIDFVector): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  const allTerms = new Set([...Object.keys(vecA), ...Object.keys(vecB)]);
  for (const term of allTerms) {
    const a = vecA[term] || 0;
    const b = vecB[term] || 0;
    dotProduct += a * b;
    normA += a * a;
    normB += b * b;
  }

  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dotProduct / denom;
}

export class RAGEngine {
  private documents: Document[] = [];
  private tokenizedDocs: string[][] = [];
  private tfidfVectors: TFIDFVector[] = [];
  private idf: TFIDFVector = {};

  loadCodebase(projectRoot: string): void {
    this.documents = [];

    const srcDir = path.join(projectRoot, "src");
    const testsDir = path.join(projectRoot, "tests");

    const sourceFiles = [
      "app/page.tsx",
      "app/cart/page.tsx",
      "app/checkout/page.tsx",
      "app/product/[id]/page.tsx",
      "components/ProductCard.tsx",
      "components/CartItemCard.tsx",
      "components/SearchBar.tsx",
      "components/Header.tsx",
      "context/CartContext.tsx",
      "data/products.ts",
    ];

    for (const file of sourceFiles) {
      const filePath = path.join(srcDir, file);
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, "utf-8");
        this.documents.push({
          id: `src/${file}`,
          content,
          type: "source",
          filePath,
          features: extractFeatures(content, "source"),
        });
      }
    }

    if (fs.existsSync(testsDir)) {
      const specFiles = fs.readdirSync(testsDir).filter((f) => f.endsWith(".spec.ts"));
      for (const file of specFiles) {
        const filePath = path.join(testsDir, file);
        const content = fs.readFileSync(filePath, "utf-8");
        this.documents.push({
          id: `tests/${file}`,
          content,
          type: "test",
          filePath,
          features: extractFeatures(content, "test"),
        });
      }

      const pagesDir = path.join(testsDir, "pages");
      if (fs.existsSync(pagesDir)) {
        const pageFiles = fs.readdirSync(pagesDir).filter((f) => f.endsWith(".ts"));
        for (const file of pageFiles) {
          const filePath = path.join(pagesDir, file);
          const content = fs.readFileSync(filePath, "utf-8");
          this.documents.push({
            id: `tests/pages/${file}`,
            content,
            type: "page-object",
            filePath,
            features: extractFeatures(content, "page-object"),
          });
        }
      }

      const fixturesDir = path.join(testsDir, "fixtures");
      if (fs.existsSync(fixturesDir)) {
        const fixtureFiles = fs.readdirSync(fixturesDir).filter((f) => f.endsWith(".ts"));
        for (const file of fixtureFiles) {
          const filePath = path.join(fixturesDir, file);
          const content = fs.readFileSync(filePath, "utf-8");
          this.documents.push({
            id: `tests/fixtures/${file}`,
            content,
            type: "fixture",
            filePath,
            features: extractFeatures(content, "fixture"),
          });
        }
      }
    }

    const configPath = path.join(projectRoot, "playwright.config.ts");
    if (fs.existsSync(configPath)) {
      const content = fs.readFileSync(configPath, "utf-8");
      this.documents.push({
        id: "playwright.config.ts",
        content,
        type: "config",
        filePath: configPath,
        features: ["config"],
      });
    }

    this.buildIndex();
  }

  private buildIndex(): void {
    this.tokenizedDocs = this.documents.map((doc) => tokenize(doc.content));
    this.idf = computeIDF(this.tokenizedDocs);
    this.tfidfVectors = this.tokenizedDocs.map((tokens) => {
      const tf = computeTF(tokens);
      return computeTFIDF(tf, this.idf);
    });
  }

  retrieve(query: string, topK: number = 5, typeFilter?: Document["type"]): SimilarityResult[] {
    const queryTokens = tokenize(query);
    const queryTF = computeTF(queryTokens);
    const queryVec = computeTFIDF(queryTF, this.idf);

    const results: SimilarityResult[] = [];
    for (let i = 0; i < this.documents.length; i++) {
      if (typeFilter && this.documents[i].type !== typeFilter) continue;
      const score = cosineSimilarity(queryVec, this.tfidfVectors[i]);
      if (score > 0) {
        results.push({ document: this.documents[i], score });
      }
    }

    return results.sort((a, b) => b.score - a.score).slice(0, topK);
  }

  analyzeCoverageGaps(): CoverageGap[] {
    const gaps: CoverageGap[] = [];
    const sourceFiles = this.documents.filter((d) => d.type === "source");
    const testFiles = this.documents.filter((d) => d.type === "test");

    for (const src of sourceFiles) {
      const srcVecIdx = this.documents.indexOf(src);
      const srcVec = this.tfidfVectors[srcVecIdx];

      let bestTestScore = 0;
      let bestTest = "";
      for (const test of testFiles) {
        const testVecIdx = this.documents.indexOf(test);
        const score = cosineSimilarity(srcVec, this.tfidfVectors[testVecIdx]);
        if (score > bestTestScore) {
          bestTestScore = score;
          bestTest = test.id;
        }
      }

      if (bestTestScore < 0.15) {
        gaps.push({
          sourceFile: src.id,
          feature: src.features.join(", ") || "unknown",
          description: `Low test coverage (similarity: ${(bestTestScore * 100).toFixed(1)}%). No test file closely matches this source file.`,
          severity: "high",
        });
      } else if (bestTestScore < 0.25) {
        gaps.push({
          sourceFile: src.id,
          feature: src.features.join(", ") || "unknown",
          description: `Partial test coverage (similarity: ${(bestTestScore * 100).toFixed(1)}%). Best match: ${bestTest}`,
          severity: "medium",
        });
      }

      const testIdMatches = src.content.match(/data-testid=["']([^"']+)["']/g) || [];
      const testIds = testIdMatches.map((m) => {
        const match = m.match(/data-testid=["']([^"']+)["']/);
        return match ? match[1] : "";
      }).filter(Boolean);

      const allTestContent = testFiles.map((t) => t.content).join("\n");
      const untestedIds = testIds.filter((id) => !id.includes("${") && !allTestContent.includes(id));

      if (untestedIds.length > 0) {
        gaps.push({
          sourceFile: src.id,
          feature: "data-testid",
          description: `${untestedIds.length} data-testid attribute(s) not referenced in any test: ${untestedIds.join(", ")}`,
          severity: untestedIds.length > 2 ? "high" : "medium",
        });
      }

      for (const feature of src.features) {
        if (feature === "testable") continue;
        const featureTestedBy = testFiles.filter((t) => t.features.includes(feature));
        if (featureTestedBy.length === 0) {
          gaps.push({
            sourceFile: src.id,
            feature,
            description: `Feature "${feature}" in ${src.id} has no corresponding test file covering it`,
            severity: "medium",
          });
        }
      }
    }

    return gaps;
  }

  analyzeTestDependencies(): string[] {
    const issues: string[] = [];
    const testFiles = this.documents.filter((d) => d.type === "test");

    for (const test of testFiles) {
      const content = test.content;

      const pageObjectImports = (content.match(/from\s+["']\.\/pages\/(\w+)["']/g) || [])
        .map((m) => {
          const match = m.match(/from\s+["']\.\/pages\/(\w+)["']/);
          return match ? match[1] : "";
        })
        .filter(Boolean);

      const pageObjectFiles = this.documents.filter((d) => d.type === "page-object");
      for (const poName of pageObjectImports) {
        const poFile = pageObjectFiles.find((p) => p.id.includes(poName));
        if (!poFile) {
          issues.push(`${test.id}: Imports Page Object "${poName}" which does not exist`);
          continue;
        }

        const poMethods = (poFile.content.match(/async\s+(\w+)\s*\(/g) || [])
          .map((m) => {
            const match = m.match(/async\s+(\w+)/);
            return match ? match[1] : "";
          })
          .filter(Boolean);

        const instancePattern = new RegExp(`(\\w+)\\s*=\\s*new\\s+${poName}`, "g");
        const instanceMatches = [...content.matchAll(instancePattern)];
        for (const instMatch of instanceMatches) {
          const varName = instMatch[1];
          const methodCallPattern = new RegExp(`${varName}\\.(\\w+)\\(`, "g");
          const calledMethods = [...content.matchAll(methodCallPattern)].map((m) => m[1]);
          for (const called of calledMethods) {
            if (!poMethods.includes(called) && !["locator", "page"].includes(called)) {
              const poProperties = (poFile.content.match(/(?:readonly|public|private|protected)?\s*(\w+)\s*[:=]/g) || [])
                .map((m) => {
                  const match = m.match(/(\w+)\s*[:=]/);
                  return match ? match[1] : "";
                });
              if (!poProperties.includes(called)) {
                issues.push(`${test.id}: Calls ${varName}.${called}() but "${called}" not found in ${poFile.id}`);
              }
            }
          }
        }
      }

      const hasBeforeEach = content.includes("test.beforeEach");
      const hasDescribe = content.includes("test.describe");
      const testBlocks = content.split(/\ntest\(/);

      if (test.id.includes("checkout")) {
        for (let i = 1; i < testBlocks.length; i++) {
          const block = testBlocks[i];
          const titleMatch = block.match(/^["'`]([^"'`]+)["'`]/);
          const title = titleMatch ? titleMatch[1] : `test #${i}`;
          const navigatesToCheckout = block.includes("checkoutPage.goto") || block.includes("proceedCheckout");
          const hasCartSetup = block.includes("addProductToCart");

          if (navigatesToCheckout && !hasCartSetup && !hasBeforeEach) {
            issues.push(`${test.id}: "${title}" navigates to checkout without cart setup (no beforeEach or inline addProductToCart)`);
          }
        }
      }

      if (!hasDescribe && testBlocks.length > 3) {
        issues.push(`${test.id}: Has ${testBlocks.length - 1} tests but no test.describe block to group them`);
      }
    }

    return issues;
  }

  analyzeFailures(failedTests: { name: string; error: string }[]): FailureAnalysis[] {
    const analyses: FailureAnalysis[] = [];

    for (const failure of failedTests) {
      const query = `${failure.name} ${failure.error}`;
      const relevantSource = this.retrieve(query, 3, "source");
      const relevantTests = this.retrieve(query, 2, "test");

      let rootCause = "Unknown";
      let suggestion = "Review the test and source code manually";

      const errorLower = failure.error.toLowerCase();

      if (errorLower.includes("timeout") || errorLower.includes("waiting for")) {
        rootCause = "Element not found or page did not load in time";
        const relevantFile = relevantSource[0]?.document.id || "unknown";
        suggestion = `Check if the element exists in ${relevantFile}. The selector may be outdated or the page may need longer load time.`;
      } else if (errorLower.includes("not visible") || errorLower.includes("tobevisible")) {
        rootCause = "Expected element is not visible on the page";
        suggestion = `The UI component may be conditionally rendered. Check the source file for rendering conditions.`;
        if (relevantSource.length > 0) {
          const srcFeatures = relevantSource[0].document.features;
          if (srcFeatures.includes("cart") && failure.name.toLowerCase().includes("checkout")) {
            rootCause = "Checkout page requires items in cart, but cart is empty";
            suggestion = "The test needs to add products to cart before navigating to checkout. Add a beforeEach hook or inline cart setup.";
          }
        }
      } else if (errorLower.includes("tocontaintext") || errorLower.includes("tohavetext")) {
        rootCause = "Text content mismatch between expected and actual";
        suggestion = `The displayed text may have changed. Check ${relevantSource[0]?.document.id || "source files"} for updated text content.`;
      } else if (errorLower.includes("strict mode violation") || errorLower.includes("resolved to")) {
        rootCause = "Selector matched multiple elements instead of one";
        suggestion = "Use more specific selectors (data-testid) to target a single element.";
      } else if (errorLower.includes("navigation") || errorLower.includes("goto")) {
        rootCause = "Page navigation failed";
        suggestion = "Check if the route exists and the dev server is running. Verify the URL pattern.";
      } else if (errorLower.includes("detached") || errorLower.includes("removed")) {
        rootCause = "Element was removed from DOM during interaction";
        suggestion = "The component may be re-rendering. Add proper wait conditions before interacting.";
      }

      if (failure.name.toLowerCase().includes("checkout") || failure.name.toLowerCase().includes("order")) {
        const checkoutTest = relevantTests.find((t) => t.document.id.includes("checkout"));
        if (checkoutTest) {
          const hasBeforeEach = checkoutTest.document.content.includes("test.beforeEach");
          const hasCartSetup = checkoutTest.document.content.includes("addProductToCart");
          if (!hasBeforeEach && !hasCartSetup) {
            rootCause = "Missing cart prerequisite - checkout tests require products in cart but no setup exists";
            suggestion = "Add a beforeEach block that navigates to home and adds a product to cart, or add inline cart setup to each test.";
          }
        }
      }

      analyses.push({
        testName: failure.name,
        errorMessage: failure.error,
        relevantSourceFiles: relevantSource,
        rootCause,
        suggestion,
      });
    }

    return analyses;
  }

  getDocumentStats(): { totalDocs: number; sourceCount: number; testCount: number; pageObjectCount: number; fixtureCount: number; totalTokens: number; vocabularySize: number } {
    return {
      totalDocs: this.documents.length,
      sourceCount: this.documents.filter((d) => d.type === "source").length,
      testCount: this.documents.filter((d) => d.type === "test").length,
      pageObjectCount: this.documents.filter((d) => d.type === "page-object").length,
      fixtureCount: this.documents.filter((d) => d.type === "fixture").length,
      totalTokens: this.tokenizedDocs.reduce((acc, doc) => acc + doc.length, 0),
      vocabularySize: Object.keys(this.idf).length,
    };
  }

  getFeatureMatrix(): { source: string; features: string[]; testedBy: string[] }[] {
    const sourceFiles = this.documents.filter((d) => d.type === "source");
    const testFiles = this.documents.filter((d) => d.type === "test");

    return sourceFiles.map((src) => ({
      source: src.id,
      features: src.features,
      testedBy: testFiles
        .filter((test) => test.features.some((f) => src.features.includes(f)))
        .map((t) => t.id),
    }));
  }
}
