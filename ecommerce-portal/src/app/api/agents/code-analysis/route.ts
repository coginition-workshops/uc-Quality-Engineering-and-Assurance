import { NextRequest, NextResponse } from "next/server";
import { buildIndex, search, analyzeCode } from "@/lib/tfidf";
import { TfIdfDocument } from "@/lib/types";

const sampleCodeDocuments: TfIdfDocument[] = [
  {
    id: "1",
    content: "import React useState useEffect component render return jsx element props state management hook lifecycle",
    filePath: "src/components/ProductCard.tsx",
    type: "source",
  },
  {
    id: "2",
    content: "cart context provider useContext addToCart removeFromCart updateQuantity clearCart totalItems totalPrice shopping basket",
    filePath: "src/context/CartContext.tsx",
    type: "source",
  },
  {
    id: "3",
    content: "API route handler GET POST DELETE request response NextRequest NextResponse products fetch data endpoint",
    filePath: "src/app/api/products/route.ts",
    type: "source",
  },
  {
    id: "4",
    content: "checkout form payment shipping address validation order submit processing credit card billing",
    filePath: "src/app/checkout/page.tsx",
    type: "source",
  },
  {
    id: "5",
    content: "authentication login register email password user session token JWT cookie secure auth middleware",
    filePath: "src/app/api/auth/login/route.ts",
    type: "source",
  },
  {
    id: "6",
    content: "playwright test expect page goto click fill locator assertion e2e end to end browser automation testing",
    filePath: "tests/e2e/home.spec.ts",
    type: "test",
  },
  {
    id: "7",
    content: "tailwind config theme extend colors fonts responsive breakpoints plugins postcss styling css utility",
    filePath: "tailwind.config.ts",
    type: "config",
  },
  {
    id: "8",
    content: "next config webpack module exports images domains experimental app router server component client",
    filePath: "next.config.ts",
    type: "config",
  },
  {
    id: "9",
    content: "product listing filter search sort category pagination grid layout card display inventory catalog browse",
    filePath: "src/app/products/page.tsx",
    type: "source",
  },
  {
    id: "10",
    content: "order management status tracking pending processing shipped delivered history timeline notification email",
    filePath: "src/app/api/orders/route.ts",
    type: "source",
  },
];

export async function POST(request: NextRequest) {
  const { query, sourceCode } = await request.json();

  if (!query) {
    return NextResponse.json({ error: "Query is required" }, { status: 400 });
  }

  const index = buildIndex(sampleCodeDocuments);
  const searchResults = search(query, index, 5);

  let codeAnalysis = null;
  if (sourceCode) {
    codeAnalysis = analyzeCode(sourceCode, query);
  }

  return NextResponse.json({
    agent: "Agent 1 - Semantic Code Analysis",
    query,
    results: searchResults.map((r) => ({
      filePath: r.document.filePath,
      type: r.document.type,
      relevanceScore: Math.round(r.score * 100) / 100,
      matchedTerms: r.matchedTerms,
    })),
    codeAnalysis,
    totalDocumentsIndexed: sampleCodeDocuments.length,
    timestamp: new Date().toISOString(),
  });
}
