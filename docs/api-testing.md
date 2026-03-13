# Hướng Dẫn Viết API Tests (Axios)

Boilerplate này đã tích hợp sẵn thư viện `axios` để test trực tiếp REST API. Để xây dựng API Test, ta cần tạo luồng liên kết giữa file `.feature` và file `api.steps.ts`.

## 1. Luồng chạy Test

1. **Gherkin Feature**: Khai báo yêu cầu bằng tiếng Anh/Việt trong `specs/features/`. Gắn tag `@api` để runner biết đây là luồng cần load nhanh chóng, bỏ qua setup Graphic UI.
2. **TypeScript Steps**: Code sẽ được ánh xạ trong `tests/step_definitions/`. Do chúng ta đang dùng mô hình Object-Oriented World Object, toàn bộ các requests, responses được lưu trữ qua biến toàn cục (contextual scope) dùng con trỏ `this`.

---

## 2. CustomWorld & Giao Tiếp Dữ Liệu (`this`)

Mọi file step definitions đều có thể truy xuất một đối tượng tên là `this: ICustomWorld`. Biến này được định nghĩa tại `tests/support/world.ts` mang theo khả năng Type-Safe.
Bạn hãy dùng `this.contextData` để truyền các tham số, ID User, Token giữa các Steps với nhau.

Cách gọi Axios request phổ biến:

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import axios from 'axios';
import assert from 'assert';
import { ICustomWorld } from '../support/world'; // Import typing bắt buộc

Given('Tôi được cài đặt API Base URL của hệ thống', function (this: ICustomWorld) {
    // Lưu base URL vào RAM của Custom World cho Scenario hiện tại
    this.contextData.apiUrl = 'https://jsonplaceholder.typicode.com';
});

When('Tôi gửi một request POST để tạo bài báo mới', async function (this: ICustomWorld) {
    const payload = { title: 'Bài viết A', id: 101 };
    
    try {
        // Lưu trữ response thu được vào biến apiResponse chung
        this.apiResponse = await axios.post(`${this.contextData.apiUrl}/posts`, payload);
    } catch (err: any) {
        // Nếu API lỗi 400, 500 => Gán đối tượng Error để step sau bắt
        this.apiError = err;
    }
});

Then('status trả về code {int}', function (this: ICustomWorld, expectedCode: number) {
    const code = this.apiResponse ? this.apiResponse.status : this.apiError.response.status;
    assert.strictEqual(code, expectedCode, "API Response Code không giống kỳ vọng");
});
```

## 3. Quản Lý Header & Authorization

Khi một API cần mang theo Token Authentication, hãy sử dụng step `Given` để Inject Config vào Axios bằng TypeScript.

```gherkin
  Given Hệ thống cấp cho tôi token xác thực hợp lệ
  When Tôi gọi request GET "/user/profile"
```

```typescript
Given('Hệ thống cấp cho tôi token xác thực hợp lệ', function (this: ICustomWorld) {
    // Hardcode test hoặc lấy từ .env
    const fakeToken = 'eyJhbGciOi...';
    
    // Khởi tạo config cho các Call về sau
    this.contextData.axiosConfig = {
        headers: {
            'Authorization': `Bearer ${fakeToken}`,
            'Content-Type': 'application/json'
        }
    };
});

When('Tôi gọi request GET {string}', async function (this: ICustomWorld, path: string) {
    const fullUrl = this.contextData.apiUrl + path;
    const config = this.contextData.axiosConfig || {}; // Get setup config (nếu có)
    
    this.apiResponse = await axios.get(fullUrl, config);
});
```

> **Mẹo:**
> Nếu project của bạn có nhiều logic phức tạp hơn, hãy khai báo thêm method vào Class `CustomWorld` tại `world.ts` ví dụ như `this.sendGetRequest()` để code step được trừu tượng hoá và gọn gàng hơn.
