import { Before, After, BeforeAll, AfterAll, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from '@playwright/test';
import { AppType } from '../config/test-config';
import * as fs from 'fs';
import * as path from 'path';

setDefaultTimeout(60000);

let browser: Browser;
let context: BrowserContext;
let page: Page;

const screenshotsDir = path.join(process.cwd(), 'screenshots');
const reportsDir = path.join(process.cwd(), 'reports');

BeforeAll(async function () {
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }
  if (!fs.existsSync(reportsDir)) {
    fs.mkdirSync(reportsDir, { recursive: true });
  }

  browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
});

Before(async function () {
  context = await browser.newContext({
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
  });
  page = await context.newPage();
  this.page = page;
  this.context = context;
  this.appType = (process.env.APP_TYPE as AppType) || 'angular';
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED) {
    const screenshotName = scenario.pickle.name.replace(/\s+/g, '-').toLowerCase();
    const screenshotPath = path.join(screenshotsDir, `FAILED-${screenshotName}-${this.appType || 'unknown'}.png`);
    const screenshot = await page.screenshot({ path: screenshotPath, fullPage: true });
    this.attach(screenshot, 'image/png');
  }

  if (context) {
    await context.close();
  }
});

AfterAll(async function () {
  if (browser) {
    await browser.close();
  }
});

export { browser, context, page };
