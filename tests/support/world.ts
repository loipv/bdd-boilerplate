import { setWorldConstructor, World, IWorldOptions, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import { AxiosResponse } from 'axios';
import { config } from './config';

// 60 seconds (default) or overridden by .env for GUI timeouts
setDefaultTimeout(config.timeoutOverride);

export interface ICustomWorld extends World {
  apiResponse: AxiosResponse | null;
  apiError: any | null;
  browser: Browser | null;
  context: BrowserContext | null;
  page: Page | null;
  contextData: Record<string, any>;
  
  initBrowser(): Promise<void>;
  closeBrowser(): Promise<void>;
}

export class CustomWorld extends World implements ICustomWorld {
  apiResponse: AxiosResponse | null = null;
  apiError: any | null = null;
  
  browser: Browser | null = null;
  context: BrowserContext | null = null;
  page: Page | null = null;
  
  contextData: Record<string, any> = {};

  constructor(options: IWorldOptions) {
    super(options);
  }

  async initBrowser(): Promise<void> {
    this.browser = await chromium.launch({ headless: true });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async closeBrowser(): Promise<void> {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);
