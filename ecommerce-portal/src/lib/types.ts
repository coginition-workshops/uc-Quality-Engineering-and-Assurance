export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered";
  createdAt: string;
  shippingAddress: ShippingAddress;
}

export interface ShippingAddress {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface TestRun {
  id: string;
  name: string;
  status: "passed" | "failed" | "running" | "pending";
  duration: number;
  timestamp: string;
  agent: string;
  details: string;
}

export interface AgentResult {
  agent: string;
  status: "success" | "error";
  data: Record<string, unknown>;
  timestamp: string;
}

export interface UserStory {
  id: string;
  title: string;
  description: string;
  acceptanceCriteria: string[];
}

export interface GeneratedTestCase {
  id: string;
  title: string;
  steps: string[];
  expectedResult: string;
  priority: "high" | "medium" | "low";
  userStoryId: string;
}

export interface TfIdfDocument {
  id: string;
  content: string;
  filePath: string;
  type: "source" | "test" | "config";
}

export interface TfIdfResult {
  document: TfIdfDocument;
  score: number;
  matchedTerms: string[];
}

export interface LintError {
  file: string;
  line: number;
  column: number;
  message: string;
  rule: string;
  severity: "error" | "warning";
  timestamp: string;
}

export interface LintHistory {
  errors: LintError[];
  commonMistakes: { rule: string; count: number; description: string }[];
}
