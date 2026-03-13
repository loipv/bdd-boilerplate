import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';
import { config } from '../support/config';

Given('I have navigated to {string}', async function (this: ICustomWorld, path: string) {
  if (!this.page) throw new Error('Page is not initialized');
  
  // Combine the environment base URL with the relative path from Gherkin
  const targetUrl = config.webBaseUrl + path;
  await this.page.goto(targetUrl);
});

When('I inspect the page', async function (this: ICustomWorld) {
  if (!this.page) throw new Error('Page is not initialized');
  await this.page.waitForLoadState('domcontentloaded');
});

Then('the page title should be {string}', async function (this: ICustomWorld, expectedTitle: string) {
  if (!this.page) throw new Error('Page is not initialized');
  const title = await this.page.title();
  
  if (title !== expectedTitle) {
      throw new Error(`Expected title "${expectedTitle}" but found "${title}"`);
  }
});

Then('I should see the text {string} on the page', async function (this: ICustomWorld, expectedText: string) {
  if (!this.page) throw new Error('Page is not initialized');
  
  // Assert text exists anywhere in the body for maximum stability
  await expect(this.page.locator('body')).toContainText(expectedText);
});
