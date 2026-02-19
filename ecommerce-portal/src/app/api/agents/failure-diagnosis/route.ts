import { NextRequest, NextResponse } from "next/server";
import { buildIndex, diagnoseFailure } from "@/lib/tfidf";
import { TfIdfDocument } from "@/lib/types";

const codeDocuments: TfIdfDocument[] = [
  {
    id: "1",
    content: "import React useState useEffect component render return jsx element props state management hook lifecycle mount unmount",
    filePath: "src/components/ProductCard.tsx",
    type: "source",
  },
  {
    id: "2",
    content: "cart context provider useContext addToCart removeFromCart updateQuantity items total price calculation reduce",
    filePath: "src/context/CartContext.tsx",
    type: "source",
  },
  {
    id: "3",
    content: "API route handler GET POST DELETE request response NextRequest NextResponse products filter search sort pagination",
    filePath: "src/app/api/products/route.ts",
    type: "source",
  },
  {
    id: "4",
    content: "checkout form payment validation address input submit order processing async await fetch error handling try catch",
    filePath: "src/app/checkout/page.tsx",
    type: "source",
  },
  {
    id: "5",
    content: "authentication login register email password validation bcrypt hash compare JWT token session cookie secure",
    filePath: "src/app/api/auth/login/route.ts",
    type: "source",
  },
  {
    id: "6",
    content: "playwright test expect page goto click fill locator timeout wait selector visible assertion navigation url",
    filePath: "tests/e2e/home.spec.ts",
    type: "test",
  },
  {
    id: "7",
    content: "product detail page params useParams router navigation link image display price stock quantity add cart button",
    filePath: "src/app/products/[id]/page.tsx",
    type: "source",
  },
  {
    id: "8",
    content: "header navigation menu links responsive mobile hamburger cart icon badge count sticky scroll shadow border",
    filePath: "src/components/Header.tsx",
    type: "source",
  },
];

export async function POST(request: NextRequest) {
  const { errorLog, testName } = await request.json();

  if (!errorLog) {
    return NextResponse.json(
      { error: "Error log is required" },
      { status: 400 }
    );
  }

  const index = buildIndex(codeDocuments);
  const diagnosis = diagnoseFailure(errorLog, index);

  return NextResponse.json({
    agent: "Agent 2 - Intelligent Failure Diagnosis",
    testName: testName || "Unknown Test",
    errorLog,
    diagnosis: diagnosis.diagnosis,
    suggestions: diagnosis.suggestions,
    relatedFiles: diagnosis.possibleCauses.map((c) => ({
      filePath: c.document.filePath,
      relevanceScore: Math.round(c.score * 100) / 100,
      matchedTerms: c.matchedTerms,
    })),
    severity: errorLog.toLowerCase().includes("error") ? "high" : "medium",
    timestamp: new Date().toISOString(),
  });
}
