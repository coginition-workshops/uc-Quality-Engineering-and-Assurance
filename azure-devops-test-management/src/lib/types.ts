// Azure DevOps Test Management Types

export interface AzureDevOpsConfig {
  organizationUrl: string;
  project: string;
  pat: string;
}

export interface TestPlan {
  id: number;
  name: string;
  description?: string;
  state: string;
  iteration?: string;
  owner?: IdentityRef;
  startDate?: string;
  endDate?: string;
  revision?: number;
  rootSuite?: TestSuiteRef;
  url?: string;
}

export interface TestSuiteRef {
  id: number;
  name: string;
  url?: string;
}

export interface TestSuite {
  id: number;
  name: string;
  suiteType: string;
  parentSuite?: TestSuiteRef;
  plan?: { id: number; name: string };
  queryString?: string;
  inheritDefaultConfigurations?: boolean;
  defaultConfigurations?: Configuration[];
  url?: string;
  children?: TestSuite[];
  testCaseCount?: number;
}

export interface TestCase {
  testCase: WorkItemRef;
  pointAssignments?: PointAssignment[];
  workItem?: WorkItem;
}

export interface WorkItemRef {
  id: number;
  name?: string;
  url?: string;
}

export interface WorkItem {
  id: number;
  name: string;
  fields?: Record<string, string | number | boolean | null>;
  url?: string;
}

export interface PointAssignment {
  id: number;
  configurationId: number;
  configurationName: string;
  testerId: string;
  testerName: string;
}

export interface TestRun {
  id: number;
  name: string;
  state: string;
  plan?: { id: number; name: string };
  startedDate?: string;
  completedDate?: string;
  totalTests: number;
  passedTests: number;
  failedTests?: number;
  incompleteTests?: number;
  notApplicableTests?: number;
  unanalyzedTests?: number;
  owner?: IdentityRef;
  buildConfiguration?: BuildConfiguration;
  url?: string;
  webAccessUrl?: string;
}

export interface TestResult {
  id: number;
  testRun?: { id: number; name?: string };
  testCase?: WorkItemRef;
  testCaseTitle: string;
  outcome: string;
  state: string;
  startedDate?: string;
  completedDate?: string;
  duration?: number;
  errorMessage?: string;
  stackTrace?: string;
  comment?: string;
  owner?: IdentityRef;
  priority?: number;
  url?: string;
}

export interface IdentityRef {
  id?: string;
  displayName: string;
  uniqueName?: string;
  imageUrl?: string;
}

export interface Configuration {
  id: number;
  name: string;
}

export interface BuildConfiguration {
  id: number;
  number: string;
  flavor?: string;
  platform?: string;
}

export interface ApiResponse<T> {
  value: T[];
  count?: number;
}

export interface ConnectionStatus {
  connected: boolean;
  message: string;
  organization?: string;
  project?: string;
}

export interface DashboardStats {
  totalPlans: number;
  totalRuns: number;
  totalPassed: number;
  totalFailed: number;
  passRate: number;
  recentRuns: TestRun[];
}

export interface LintError {
  timestamp: string;
  file: string;
  line?: number;
  column?: number;
  rule: string;
  message: string;
  severity: "error" | "warning";
}

export interface LintReport {
  errors: LintError[];
  commonMistakes: { rule: string; count: number; description: string }[];
  lastRunTimestamp: string;
}
