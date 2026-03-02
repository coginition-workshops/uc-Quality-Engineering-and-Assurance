# Azure DevOps Test Management

A Next.js 15 web application that integrates with Azure DevOps Test Plans via the REST API (v7.1). Manage test plans, suites, cases, runs, and results from a modern web UI.

## Features

- **Dashboard** — Overview with test plan/run counts, pass rates, and quick navigation
- **Test Plans** — List, create, and view test plans with drill-down into suites and cases
- **Test Suites** — Browse suites within a plan and view associated test cases
- **Test Runs** — List all runs with progress bars, view run details and individual test results
- **Settings** — Test your Azure DevOps connection and view required configuration

## Getting Started

### Prerequisites

- Node.js 18+
- An Azure DevOps organization with Test Plans enabled
- A Personal Access Token (PAT) with the following permissions:
  - **Test Management** — Read & Write
  - **Work Items** — Read
  - **Project and Team** — Read

### Setup

1. Install dependencies:

```bash
cd azure-devops-test-management
npm install
```

2. Copy the environment file and fill in your values:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```
AZURE_DEVOPS_ORG_URL=https://dev.azure.com/your-organization
AZURE_DEVOPS_PROJECT=your-project-name
AZURE_DEVOPS_PAT=your-personal-access-token
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
  lib/
    types.ts                  # TypeScript types for Azure DevOps entities
    azure-devops-client.ts    # REST API client
  components/
    Sidebar.tsx               # Navigation sidebar
    StatCard.tsx              # Dashboard stat cards
    StatusBadge.tsx           # Status indicator badges
    LoadingSpinner.tsx        # Loading state component
    ErrorMessage.tsx          # Error display component
  app/
    page.tsx                  # Dashboard
    settings/page.tsx         # Connection settings
    test-plans/page.tsx       # Test plans list
    test-plans/[planId]/      # Plan detail with suites & cases
    test-runs/page.tsx        # Test runs list
    test-runs/[runId]/        # Run detail with results
    api/azure-devops/         # Server-side API routes
```

## Tech Stack

- **Next.js 15** with App Router
- **TypeScript**
- **Tailwind CSS v4**
- **Azure DevOps REST API v7.1**
