# Hướng Dẫn Mocking Integration (Nock)

Trong quá trình Automation Testing nội bộ (Integration), có thể bạn muốn kiểm tra khả năng bắt lỗi (Error Handling), hoặc cách xử lý giao dịch của hệ thống khi một bên thứ ba (Ví dụ: Momo, Stripe, SMS Gateway) lăn ra "chết".

Bạn không thể chủ động bắt các nền tảng thật này trả về mã 500 được, vì thế **Mocking** bằng thư viện `nock` được đưa vào để chặn request ra mạng LAN và trả về phản hồi bị lỗi nhân tạo.

## 1. Quy định dọn dẹp (Teardown)

Nock hoạt động bằng cách sửa đổi HTTP Client (như Axios/Fetch) ở tầng thấp của NodeJS. Nếu không dọn dẹp cẩn thận, toàn bộ các bài test theo sau sẽ bị chặn lại vì Node nghĩ API đó bị sập "giả vờ" mãi mãi.

Rất may, Boilerplate này đã auto dọn dẹp trong `tests/hooks/hooks.ts`:

```typescript
After(async function (this: ICustomWorld, scenario: ITestCaseHookParameter) {
  // Khi kịch bản chạy xong, dù lỗi hay thành công, NOCK sẽ luôn bị dọn sạch
  nock.cleanAll(); 
});
```

## 2. Giao thức Nock Intercept

File `mock.steps.ts` sẽ chịu trách nhiệm chặn các Domain cụ thể.

```gherkin
Feature: Thanh Toán

  @mock
  Scenario: Chặn kết nối tới Cổng Thanh Toán và trả mã 504 Gateway Timeout
    Given Cổng thanh toán ngoại vi bị sập mạng trả về 504
    When Tôi khởi tạo lại giao dịch mới với số tiền 1000
    Then Tôi nhận được phản hồi ghi "Dịch vụ gián đoạn, vui lòng thử lại sau"
```

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import nock from 'nock';
import axios from 'axios';
import assert from 'assert';
import { ICustomWorld } from '../support/world';

Given('Cổng thanh toán ngoại vi bị sập mạng trả về {int}', function (this: ICustomWorld, statusCode: number) {
    const paymentServer = 'https://gate.test-payment.com';
    this.contextData.url = paymentServer;

    // Chặn luồng Request: 
    // Bất cứ ai (Code nội bộ của bạn, hoặc API Test axios) khi post() tới path /charge
    // Nó sẽ KHÔNG bay ra internet, mà Nodejs lập tức trả về object sau:
    nock(paymentServer)
        .post('/charge')
        .reply(statusCode, { message: 'Gateway Timeout Error' });
});

When('Tôi khởi tạo lại giao dịch mới với số tiền {int}', async function (this: ICustomWorld, amount: number) {
    try {
        await axios.post(`${this.contextData.url}/charge`, { data: amount });
        this.contextData.result = "Thành Công";
    } catch(err: any) {
        // Axios bắt được mã 504 do thằng Nock sinh ra
        this.contextData.result = "Dịch vụ gián đoạn, vui lòng thử lại sau";
    }
});

Then('Tôi nhận được phản hồi ghi {string}', function(this: ICustomWorld, expected: string) {
    assert.strictEqual(this.contextData.result, expected);
});
```

*Mocking rất có ích khi test các hệ thống micro-services để kiểm tra độ trễ (latency), timeout, lỗi JSON parse, thay vì test Happy Path.*
