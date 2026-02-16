import { chromium, Browser, Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

interface PerformanceResult {
  app: string;
  page: string;
  loadTime: number;
  domContentLoaded: number;
  firstPaint: number;
}

async function measurePageLoad(page: Page, url: string, pageName: string, appName: string): Promise<PerformanceResult> {
  const start = Date.now();
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  const domContentLoaded = Date.now() - start;
  await page.waitForLoadState('networkidle').catch(() => {});
  const loadTime = Date.now() - start;

  const firstPaint = domContentLoaded;

  return { app: appName, page: pageName, loadTime, domContentLoaded, firstPaint };
}

async function runPerformanceTests(): Promise<void> {
  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
  const results: PerformanceResult[] = [];

  const dotnetPages = [
    { url: 'http://localhost:5050/Account/Login', name: 'Login' },
  ];

  const angularPages = [
    { url: 'http://localhost:4200/login', name: 'Login' },
  ];

  for (const p of dotnetPages) {
    const context = await browser.newContext();
    const page = await context.newPage();
    const result = await measurePageLoad(page, p.url, p.name, '.NET MVC');
    results.push(result);
    await context.close();
  }

  for (const p of angularPages) {
    const context = await browser.newContext();
    const page = await context.newPage();
    const result = await measurePageLoad(page, p.url, p.name, 'Angular');
    results.push(result);
    await context.close();
  }

  const dotnetContext = await browser.newContext();
  const dotnetPage = await dotnetContext.newPage();
  await dotnetPage.goto('http://localhost:5050/Account/Login', { waitUntil: 'networkidle' });
  await dotnetPage.fill('[data-testid="username-input"]', 'admin');
  await dotnetPage.fill('[data-testid="password-input"]', 'admin123');
  await dotnetPage.click('[data-testid="login-button"]');
  await dotnetPage.waitForTimeout(2000);

  const dotnetAuthPages = [
    { url: 'http://localhost:5050/Dashboard', name: 'Dashboard' },
    { url: 'http://localhost:5050/Employee/Index', name: 'Employee List' },
    { url: 'http://localhost:5050/Employee/Create', name: 'Employee Form' },
  ];

  for (const p of dotnetAuthPages) {
    const result = await measurePageLoad(dotnetPage, p.url, p.name, '.NET MVC');
    results.push(result);
  }
  await dotnetContext.close();

  const angularContext = await browser.newContext();
  const angularPage = await angularContext.newPage();
  await angularPage.goto('http://localhost:4200/login', { waitUntil: 'networkidle' });
  await angularPage.fill('[data-testid="username-input"]', 'admin');
  await angularPage.fill('[data-testid="password-input"]', 'admin123');
  await angularPage.click('[data-testid="login-button"]');
  await angularPage.waitForTimeout(2000);

  const angularAuthPages = [
    { url: 'http://localhost:4200/dashboard', name: 'Dashboard' },
    { url: 'http://localhost:4200/employees', name: 'Employee List' },
    { url: 'http://localhost:4200/employees/add', name: 'Employee Form' },
  ];

  for (const p of angularAuthPages) {
    const result = await measurePageLoad(angularPage, p.url, p.name, 'Angular');
    results.push(result);
  }
  await angularContext.close();

  await browser.close();

  const reportsDir = path.join(process.cwd(), 'reports');
  if (!fs.existsSync(reportsDir)) fs.mkdirSync(reportsDir, { recursive: true });
  fs.writeFileSync(path.join(reportsDir, 'performance-results.json'), JSON.stringify(results, null, 2));

  console.log('\n=== Performance Comparison Results ===\n');
  console.log('| Page | .NET Load (ms) | Angular Load (ms) | Difference | Winner |');
  console.log('|------|----------------|-------------------|------------|--------|');

  const pages = ['Login', 'Dashboard', 'Employee List', 'Employee Form'];
  for (const pageName of pages) {
    const dotnet = results.find(r => r.app === '.NET MVC' && r.page === pageName);
    const angular = results.find(r => r.app === 'Angular' && r.page === pageName);
    if (dotnet && angular) {
      const diff = angular.loadTime - dotnet.loadTime;
      const winner = diff < 0 ? 'Angular' : diff > 0 ? '.NET' : 'Tie';
      console.log(`| ${pageName} | ${dotnet.loadTime} | ${angular.loadTime} | ${Math.abs(diff)}ms | ${winner} |`);
    }
  }

  console.log('\nPerformance results saved to reports/performance-results.json');
}

runPerformanceTests().catch(console.error);
