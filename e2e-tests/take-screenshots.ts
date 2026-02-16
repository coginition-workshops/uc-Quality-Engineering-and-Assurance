import { chromium } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

async function takeScreenshots(): Promise<void> {
  const screenshotsDir = path.join(process.cwd(), 'screenshots');
  if (!fs.existsSync(screenshotsDir)) fs.mkdirSync(screenshotsDir, { recursive: true });

  const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });

  const dotnetCtx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const dotnetPage = await dotnetCtx.newPage();

  await dotnetPage.goto('http://localhost:5050/Account/Login', { waitUntil: 'networkidle' });
  await dotnetPage.screenshot({ path: path.join(screenshotsDir, 'dotnet-login.png'), fullPage: true });

  await dotnetPage.fill('[data-testid="username-input"]', 'admin');
  await dotnetPage.fill('[data-testid="password-input"]', 'admin123');
  await dotnetPage.click('[data-testid="login-button"]');
  await dotnetPage.waitForTimeout(2000);
  await dotnetPage.screenshot({ path: path.join(screenshotsDir, 'dotnet-dashboard.png'), fullPage: true });

  await dotnetPage.goto('http://localhost:5050/Employee/Index', { waitUntil: 'domcontentloaded' });
  await dotnetPage.waitForTimeout(1000);
  await dotnetPage.screenshot({ path: path.join(screenshotsDir, 'dotnet-employee-list.png'), fullPage: true });

  await dotnetPage.goto('http://localhost:5050/Employee/Create', { waitUntil: 'domcontentloaded' });
  await dotnetPage.waitForTimeout(1000);
  await dotnetPage.screenshot({ path: path.join(screenshotsDir, 'dotnet-employee-form.png'), fullPage: true });
  await dotnetCtx.close();

  const angularCtx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const angularPage = await angularCtx.newPage();

  await angularPage.goto('http://localhost:4200/login', { waitUntil: 'networkidle' });
  await angularPage.screenshot({ path: path.join(screenshotsDir, 'angular-login.png'), fullPage: true });

  await angularPage.fill('[data-testid="username-input"]', 'admin');
  await angularPage.fill('[data-testid="password-input"]', 'admin123');
  await angularPage.click('[data-testid="login-button"]');
  await angularPage.waitForTimeout(2000);
  await angularPage.screenshot({ path: path.join(screenshotsDir, 'angular-dashboard.png'), fullPage: true });

  await angularPage.goto('http://localhost:4200/employees', { waitUntil: 'networkidle' });
  await angularPage.waitForTimeout(1000);
  await angularPage.screenshot({ path: path.join(screenshotsDir, 'angular-employee-list.png'), fullPage: true });

  await angularPage.goto('http://localhost:4200/employees/add', { waitUntil: 'networkidle' });
  await angularPage.waitForTimeout(1000);
  await angularPage.screenshot({ path: path.join(screenshotsDir, 'angular-employee-form.png'), fullPage: true });
  await angularCtx.close();

  await browser.close();
  console.log('Screenshots saved to screenshots/ directory');
}

takeScreenshots().catch(console.error);
