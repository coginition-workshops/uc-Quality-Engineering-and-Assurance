import { TfIdfDocument, TfIdfResult } from "./types";

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

function termFrequency(term: string, tokens: string[]): number {
  const count = tokens.filter((t) => t === term).length;
  return count / tokens.length;
}

function inverseDocumentFrequency(
  term: string,
  allDocTokens: string[][]
): number {
  const docsWithTerm = allDocTokens.filter((tokens) =>
    tokens.includes(term)
  ).length;
  if (docsWithTerm === 0) return 0;
  return Math.log(allDocTokens.length / docsWithTerm);
}

export function buildIndex(documents: TfIdfDocument[]): {
  documents: TfIdfDocument[];
  tokenizedDocs: string[][];
  vocabulary: Set<string>;
} {
  const tokenizedDocs = documents.map((doc) => tokenize(doc.content));
  const vocabulary = new Set<string>();
  tokenizedDocs.forEach((tokens) => tokens.forEach((t) => vocabulary.add(t)));
  return { documents, tokenizedDocs, vocabulary };
}

export function search(
  query: string,
  index: {
    documents: TfIdfDocument[];
    tokenizedDocs: string[][];
    vocabulary: Set<string>;
  },
  topK: number = 5
): TfIdfResult[] {
  const queryTokens = tokenize(query);
  const results: TfIdfResult[] = [];

  index.documents.forEach((doc, i) => {
    const docTokens = index.tokenizedDocs[i];
    let score = 0;
    const matchedTerms: string[] = [];

    queryTokens.forEach((term) => {
      const tf = termFrequency(term, docTokens);
      const idf = inverseDocumentFrequency(term, index.tokenizedDocs);
      const tfidf = tf * idf;
      if (tfidf > 0) {
        score += tfidf;
        matchedTerms.push(term);
      }
    });

    if (score > 0) {
      results.push({ document: doc, score, matchedTerms });
    }
  });

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, topK);
}

export function analyzeCode(
  sourceCode: string,
  query: string
): { relevantSections: string[]; analysis: string } {
  const lines = sourceCode.split("\n");
  const queryTokens = tokenize(query);
  const relevantSections: string[] = [];

  const windowSize = 5;
  for (let i = 0; i < lines.length; i += windowSize) {
    const section = lines.slice(i, i + windowSize).join("\n");
    const sectionTokens = tokenize(section);
    const overlap = queryTokens.filter((t) => sectionTokens.includes(t));
    if (overlap.length > 0) {
      relevantSections.push(
        `Lines ${i + 1}-${Math.min(i + windowSize, lines.length)}:\n${section}`
      );
    }
  }

  const analysis =
    relevantSections.length > 0
      ? `Found ${relevantSections.length} relevant code sections matching query terms: ${queryTokens.join(", ")}`
      : `No direct matches found for query terms: ${queryTokens.join(", ")}`;

  return { relevantSections, analysis };
}

export function diagnoseFailure(
  errorLog: string,
  codeIndex: {
    documents: TfIdfDocument[];
    tokenizedDocs: string[][];
    vocabulary: Set<string>;
  }
): {
  possibleCauses: TfIdfResult[];
  diagnosis: string;
  suggestions: string[];
} {
  const errorTokens = tokenize(errorLog);
  const possibleCauses = search(errorLog, codeIndex, 3);

  const errorPatterns: Record<string, { diagnosis: string; suggestion: string }> = {
    typeerror: {
      diagnosis: "Type mismatch detected",
      suggestion: "Check variable types and ensure proper type casting",
    },
    referenceerror: {
      diagnosis: "Undefined reference detected",
      suggestion: "Verify variable declarations and import statements",
    },
    syntaxerror: {
      diagnosis: "Syntax error detected",
      suggestion: "Check for missing brackets, semicolons, or malformed expressions",
    },
    timeout: {
      diagnosis: "Operation timeout detected",
      suggestion: "Check for infinite loops, slow network requests, or increase timeout limits",
    },
    null: {
      diagnosis: "Null/undefined access detected",
      suggestion: "Add null checks and optional chaining where needed",
    },
    import: {
      diagnosis: "Module import issue detected",
      suggestion: "Verify module paths and ensure dependencies are installed",
    },
  };

  const suggestions: string[] = [];
  let diagnosis = "General failure detected - analyzing code context";

  for (const [pattern, info] of Object.entries(errorPatterns)) {
    if (errorTokens.includes(pattern)) {
      diagnosis = info.diagnosis;
      suggestions.push(info.suggestion);
    }
  }

  if (possibleCauses.length > 0) {
    suggestions.push(
      `Review related files: ${possibleCauses.map((c) => c.document.filePath).join(", ")}`
    );
  }

  if (suggestions.length === 0) {
    suggestions.push("Review the error stack trace for more context");
    suggestions.push("Check recent code changes that may have introduced the issue");
  }

  return { possibleCauses, diagnosis, suggestions };
}
