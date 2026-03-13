# Hướng Dẫn Viết Web UI Tests (Playwright)

Boilerplate này dùng sức mạnh của `@playwright/test` để cung cấp engine quét DOM và điều khiển Browser siêu tốc để giả lập UI Testing dưới dạng BDD Gherkin.

## 1. Cơ chế hoạt động của Browser

Browser Automation rất nặng so với API request thông thường. Do đó, chúng ta KHÔNG khởi tạo Browser context cho mọi test case. Chúng ta chỉ chạy Playwright khi nào kịch bản được đánh tag `@web`.

Trong `tests/hooks/hooks.ts`:
```typescript
Before({ tags: '@web' }, async function (this: ICustomWorld) {
  // Chỉ mở Browser nếu Scenario có gắn tag @web
  await this.initBrowser();
});

After({ tags: '@web' }, async function (this: ICustomWorld) {
  // Tắt Browser khi Test xong để dọn dẹp RAM
  await this.closeBrowser();
});
```

## 2. Viết UI Scenario (Gherkin)

Hãy gắn tag `@web` trên Scenario hoặc ngay trên đầu tệp Feature.

```gherkin
Feature: Đăng nhập giao diện Web

  @web
  Scenario: Kiểm tra các thành phần Input trên trang Login
    Given Tôi truy cập vào trang "https://my-web.com/login"
    When Tôi đợi trang web tải xong hoàn toàn
    Then Tôi phải nhìn thấy thẻ input có placeholder là "Username"
    And Tôi không được nhìn thấy báo lỗi nào
```

## 3. Playwright Locators trong Step Definitions

Dùng đối tượng `this.page` (được CustomWorld quản lý) để thực thi mọi lệnh với web layout. Chú ý luôn dùng Playwright Assertions (`expect()`) thay vì `assert` thuần tuý, vì Playwright `expect` hỗ trợ cơ chế **Auto-waiting** chống flaky tests (chờ phần tử xuất hiện).

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ICustomWorld } from '../support/world';

Given('Tôi truy cập vào trang {string}', async function (this: ICustomWorld, url: string) {
    if (!this.page) throw new Error('Trang chưa được khởi tạo! Nhớ thêm tag @web.');
    
    await this.page.goto(url);
});

When('Tôi đợi trang web tải xong hoàn toàn', async function (this: ICustomWorld) {
    // Đợi DOM load xong để các query an toàn hơn
    await this.page!.waitForLoadState('domcontentloaded');
});

Then('Tôi phải nhìn thấy thẻ input có placeholder là {string}', async function (this: ICustomWorld, placeholderText: string) {
    // Ưu tiên dùng getBy* methods thay vì CSS selectors để mô phỏng giống user nhất
    const inputLocator = this.page!.getByPlaceholder(placeholderText);
    
    // Auto-wait cho tới khi element thực sự Visible trên màn hình.
    // Nếu dùng assert(await inputLocator.isVisible()) hệ thống có thể failed ngay 
    // do check quá nhanh trước khi ReactJS kịp render. Dùng expect của PW giải quyết được việc này.
    await expect(inputLocator).toBeVisible(); 
});
```

## 4. Timeout và Flakiness

Mỗi `Step` của Cucumber mặc định sẽ Timeout sau một khoảng thời gian ngắn. Tuy nhiên, load giao diện Web cần thời gian dài hơn để tải hình ảnh, font chữ hoặc các async requests khác.
Vì vậy, `setDefaultTimeout(60 * 1000);` đã được cài vào `world.ts` nâng mức chờ Global của một Web Test lên 60 giây để đảm bảo ổn định.
