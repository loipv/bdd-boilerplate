# BDD Boilerplate (TypeScript Edition)

This repository contains a robust Behavior-Driven Development (BDD) testing boilerplate tailored for **Node.js + TypeScript** projects. It natively supports **API Testing**, **Web UI Testing (Playwright)**, and **Mocking/Integration Testing**.

## Setup/Installation

1. Ensure you have Node.js installed.
2. Install npm dependencies (including TypeScript and compiler typing headers):
   ```bash
   npm install
   ```
3. Initialize the Playwright Browsers (Required for Web UI tests):
   ```bash
   npx playwright install --with-deps
   ```

## Folder Structure

This boilerplate strictly separates `Business Specifications` from `Automation Implementation`.

```text
bdd-boilerplate/
├── specs/                   # Business Rules & Requirements
│   ├── features/            # Cucumber Gherkin (.feature) files
│   ├── prd/                 # Product Requirement Documents (.md)
│   ├── ui/                  # UI Design Specifications (.md)
│   └── README.md            
├── tests/                   # TypeScript Automation Implementation
│   ├── step_definitions/    # Handlers for Gherkin steps (.ts)
│   ├── hooks/               # Cucumber Lifecycle Hooks (.ts)
│   └── support/             # Custom World Config & Utils (.ts)
├── reports/                 # Output for Living Documentation (HTML)
├── tsconfig.json            # TypeScript Compiler Configuration
├── package.json             # NPM Configurations
└── cucumber.cjs             # Cucumber Run Configuration (CommonJS script)
```

## Environment Configuration (.env)

To avoid hardcoding URLs and to support testing across different environments (Staging, Production, Local), this boilerplate uses `dotenv` paired with a strongly-typed `config.ts` service.

1. **Set up your local environment file:**
   ```bash
   cp .env.example .env
   ```
2. **Modify the variables** in `.env` to point to the desired servers:
   ```env
   API_BASE_URL=https://api.your-staging.com
   WEB_BASE_URL=https://staging.example.com
   ```
3. **Usage in Step Definitions:** Never call `process.env` directly. Instead, import the centralized configuration object:
   ```typescript
   import { config } from '../support/config';
   
   console.log(config.apiBaseUrl);
   ```

## How To Write Tests

### 1. Document Business Requirements (Optional)
Store your product specs inside `specs/prd/` and your user interface mockups/designs inside `specs/ui/`.

### 2. Write the Gherkin Feature
Create a new `.feature` file inside `specs/features/`. Use the Given-When-Then pattern to outline your scenarios.
```gherkin
Feature: Example Feature

  @api
  Scenario: Testing an API
    Given I want to query my API
    When I send a valid request
    Then I should receive a 200 response
```

### 3. Implement the TypeScript Step Definitions
Create a `.ts` file inside `tests/step_definitions/`. Match the Given/When/Then text from your Gherkin feature.

*All step definitions have access to `this` mapping to the `ICustomWorld` defined in `tests/support/world.ts`.*

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';

Given('I want to query my API', async function (this: ICustomWorld) {
    // Utilize this.contextData to pass variables between steps
    this.contextData.myVariable = 'foobar';
});
```

## Running Tests

Custom NPM scripts have been provided for convenience. The `--loader ts-node/esm` flag is used under the hood to compile TypeScript on the fly without emitting build files.

- **Run All Tests:**
  ```bash
  npm run test
  ```
- **Run API Tests Only:**
  ```bash
  npm run test:api
  ```
- **Run Web/UI Tests Only:**
  ```bash
  npm run test:web
  ```
- **Run Mocked/Integration Tests Only:**
  ```bash
  npm run test:mock
  ```

## Living Documentation

"Living Documentation" gives non-technical stakeholders visibility into what is actively tested and passing without looking at code.

- **Generate the HTML Report:**
  ```bash
  npm run test:report
  ```
- Open the resulting `reports/report.html` file in any web browser to view the dynamic specification results.

## Advanced Testing Guides

For in-depth explanations on writing specific testing subsets, please consult the comprehensive tutorials located in the `docs/` folder:
- [📂 Cấu trúc thư mục (Folder Structure)](docs/folder-structure.md) - Hướng dẫn chi tiết cấu trúc thư mục phân tách giữa nghiệp vụ và code.
- [📘 BDD Gherkin Guide](docs/gherkin-guide.md) - Learn how to outline business rules (`Given`, `When`, `Then`) effectively.
- [🌐 API Testing with Axios](docs/api-testing.md) - Learn how to build context-aware REST API steps.
- [💻 Web UI Testing with Playwright](docs/web-testing.md) - Learn how to manage the auto-waiting UI Locators and the `@web` lifecycle hooks.
- [🔗 Mocking with Nock](docs/integration-mocking.md) - Learn how to fake external third-party service failures to test resilient software designs.

## Examples Included
- **`@api`**: Demonstrates querying a generic REST API using `axios`.
- **`@web`**: Demonstrates navigating and asserting web elements using `@playwright/test`.
- **`@mock`**: Demonstrates overriding external service responses (error handling) using `nock`.
- See `tests/hooks/hooks.ts` for examples of Database Seeding, Data Cleaning, and Browser Teardowns using lifecycle hooks.