import type {
  AzureDevOpsConfig,
  TestPlan,
  TestSuite,
  TestCase,
  TestRun,
  TestResult,
  ApiResponse,
} from "./types";

export class AzureDevOpsClient {
  private organizationUrl: string;
  private project: string;
  private headers: HeadersInit;
  private apiVersion = "api-version=7.1";

  constructor(config: AzureDevOpsConfig) {
    this.organizationUrl = config.organizationUrl.replace(/\/$/, "");
    this.project = config.project;
    const token = Buffer.from(`:${config.pat}`).toString("base64");
    this.headers = {
      Authorization: `Basic ${token}`,
      "Content-Type": "application/json",
    };
  }

  private buildUrl(path: string, queryParams?: Record<string, string>): string {
    const baseUrl = `${this.organizationUrl}/${encodeURIComponent(this.project)}/_apis${path}`;
    const params = new URLSearchParams({ ...queryParams });
    params.set("api-version", "7.1");
    return `${baseUrl}?${params.toString()}`;
  }

  private async request<T>(url: string, options?: RequestInit): Promise<T> {
    const response = await fetch(url, {
      ...options,
      headers: { ...this.headers, ...options?.headers },
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Azure DevOps API error (${response.status}): ${errorText}`
      );
    }

    return response.json() as Promise<T>;
  }

  // ---- Connection ----
  async testConnection(): Promise<{ connected: boolean; message: string }> {
    try {
      const url = `${this.organizationUrl}/_apis/projects/${encodeURIComponent(this.project)}?${this.apiVersion}`;
      await this.request(url);
      return { connected: true, message: "Successfully connected to Azure DevOps." };
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error";
      return { connected: false, message: `Connection failed: ${message}` };
    }
  }

  // ---- Test Plans ----
  async getTestPlans(): Promise<TestPlan[]> {
    const url = this.buildUrl("/testplan/plans");
    const response = await this.request<ApiResponse<TestPlan>>(url);
    return response.value ?? [];
  }

  async getTestPlan(planId: number): Promise<TestPlan> {
    const url = this.buildUrl(`/testplan/plans/${planId}`);
    return this.request<TestPlan>(url);
  }

  async createTestPlan(plan: {
    name: string;
    description?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<TestPlan> {
    const url = this.buildUrl("/testplan/plans");
    return this.request<TestPlan>(url, {
      method: "POST",
      body: JSON.stringify(plan),
    });
  }

  // ---- Test Suites ----
  async getTestSuites(planId: number): Promise<TestSuite[]> {
    const url = this.buildUrl(`/testplan/plans/${planId}/suites`);
    const response = await this.request<ApiResponse<TestSuite>>(url);
    return response.value ?? [];
  }

  async getTestSuite(planId: number, suiteId: number): Promise<TestSuite> {
    const url = this.buildUrl(`/testplan/plans/${planId}/suites/${suiteId}`);
    return this.request<TestSuite>(url);
  }

  async createTestSuite(
    planId: number,
    suite: { name: string; suiteType: string; parentSuiteId?: number }
  ): Promise<TestSuite> {
    const url = this.buildUrl(`/testplan/plans/${planId}/suites`);
    return this.request<TestSuite>(url, {
      method: "POST",
      body: JSON.stringify(suite),
    });
  }

  // ---- Test Cases ----
  async getTestCases(planId: number, suiteId: number): Promise<TestCase[]> {
    const url = this.buildUrl(
      `/testplan/plans/${planId}/suites/${suiteId}/testcase`
    );
    const response = await this.request<ApiResponse<TestCase>>(url);
    return response.value ?? [];
  }

  // ---- Test Runs ----
  async getTestRuns(): Promise<TestRun[]> {
    const url = this.buildUrl("/test/runs");
    const response = await this.request<ApiResponse<TestRun>>(url);
    return response.value ?? [];
  }

  async getTestRun(runId: number): Promise<TestRun> {
    const url = this.buildUrl(`/test/runs/${runId}`);
    return this.request<TestRun>(url);
  }

  async createTestRun(run: {
    name: string;
    plan: { id: number };
    pointIds?: number[];
    automated?: boolean;
  }): Promise<TestRun> {
    const url = this.buildUrl("/test/runs");
    return this.request<TestRun>(url, {
      method: "POST",
      body: JSON.stringify(run),
    });
  }

  async updateTestRun(
    runId: number,
    update: { state?: string; comment?: string }
  ): Promise<TestRun> {
    const url = this.buildUrl(`/test/runs/${runId}`);
    return this.request<TestRun>(url, {
      method: "PATCH",
      body: JSON.stringify(update),
    });
  }

  // ---- Test Results ----
  async getTestResults(runId: number): Promise<TestResult[]> {
    const url = this.buildUrl(`/test/runs/${runId}/results`);
    const response = await this.request<ApiResponse<TestResult>>(url);
    return response.value ?? [];
  }

  async updateTestResults(
    runId: number,
    results: { id: number; outcome: string; comment?: string }[]
  ): Promise<TestResult[]> {
    const url = this.buildUrl(`/test/runs/${runId}/results`);
    return this.request<TestResult[]>(url, {
      method: "PATCH",
      body: JSON.stringify(results),
    });
  }
}

export function createClient(): AzureDevOpsClient | null {
  const organizationUrl = process.env.AZURE_DEVOPS_ORG_URL;
  const project = process.env.AZURE_DEVOPS_PROJECT;
  const pat = process.env.AZURE_DEVOPS_PAT;

  if (!organizationUrl || !project || !pat) {
    return null;
  }

  return new AzureDevOpsClient({ organizationUrl, project, pat });
}
