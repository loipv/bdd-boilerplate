import 'dotenv/config'; // Loads .env into process.env before anything else runs
import { BeforeAll, AfterAll, Before, After, ITestCaseHookParameter } from '@cucumber/cucumber';
import nock from 'nock';
import { ICustomWorld } from '../support/world';

// --- Global Setup (Runs Once) ---
BeforeAll(async function () {
  console.log('--- GLOBAL SETUP: Initializing test environment ---');
});

AfterAll(async function () {
  console.log('--- GLOBAL TEARDOWN: Cleaning up test environment ---');
  nock.cleanAll();
  nock.restore();
});

// --- Scenario Setup (Runs before/after EACH Scenario) ---

Before(async function (this: ICustomWorld, scenario: ITestCaseHookParameter) {
  console.log(`\nStarting Scenario: ${scenario.pickle.name}`);
  console.log('-> Seeding database data...');
});

After(async function (this: ICustomWorld, scenario: ITestCaseHookParameter) {
  console.log(`\nFinished Scenario: ${scenario.pickle.name} (Status: ${scenario.result?.status})`);
  console.log('-> Cleaning up database data...');
  nock.cleanAll();
});

// --- Conditional Tagged Hooks ---

Before({ tags: '@web' }, async function (this: ICustomWorld) {
  console.log('-> @web Hook: Launching Playwright browser...');
  await this.initBrowser();
});

After({ tags: '@web' }, async function (this: ICustomWorld) {
  console.log('-> @web Hook: Closing Playwright browser...');
  await this.closeBrowser();
});
