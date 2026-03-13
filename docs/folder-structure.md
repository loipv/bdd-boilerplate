# Cấu trúc thư mục (Folder Structure Guide)

Dự án BDD Boilerplate này được thiết kế với việc phân tách rõ ràng giữa **Đặc tả nghiệp vụ (Business Specifications)** và **Triển khai tự động hóa (Automation Implementation)**. Việc này giúp cho cả những người không chuyên về kỹ thuật (BA, PO) và các kỹ sư kiểm thử (QA, Automation Test) có thể dễ dàng cộng tác một cách hiệu quả.

## Tổng quan cấu trúc thư mục

```text
bdd-boilerplate/
├── config/                  # Cấu hình dự án & môi trường
├── docs/                    # Tài liệu hướng dẫn chi tiết (Guides)
├── reports/                 # Báo cáo kết quả kiểm thử (Test Reports)
├── scripts/                 # Các script hỗ trợ tự động hóa, build, deploy
├── specs/                   # Đặc tả nghiệp vụ & Yêu cầu sản phẩm
│   ├── features/            # Các file kịch bản Gherkin (.feature)
│   ├── prd/                 # Tài liệu Yêu cầu Sản phẩm (Product Requirements)
│   ├── system/              # Đặc tả hệ thống, luồng nghiệp vụ
│   └── ui/                  # Đặc tả thiết kế giao diện, mockups
├── tests/                   # Code tự động hóa (TypeScript)
│   ├── hooks/               # Cucumber Lifecycle Hooks (Before, After, vv.)
│   ├── interfaces/          # TypeScript Interfaces & Types
│   ├── step_definitions/    # Code thực thi các bước (Given/When/Then)
│   └── support/             # Cấu hình Cucumber World và thiết lập chung
```

## Chi tiết chức năng từng thư mục chính

### 1. `specs/` (Đặc tả nghiệp vụ)
Thư mục này chứa toàn bộ các yêu cầu, kịch bản nghiệp vụ. 
- **`features/`**: Nơi quan trọng nhất chứa các file kịch bản kiểm thử viết bằng ngôn ngữ Gherkin (`.feature`). Mỗi file mô tả hành vi của phần mềm dưới góc nhìn người dùng, theo định dạng `Given-When-Then`. Cả BA và QA đều có thể đọc/viết file này.
- **`prd/`**: Nơi lưu trữ các tài liệu Product Requirement Document gốc dạng Markdown.
- **`ui/`**: Chứa các đặc tả liên quan đến thao tác trên giao diện, có thể là link tới bản thiết kế hoặc hình ảnh diễn giải.
- **`system/`**: Các tài liệu thiết kế hệ thống, backend flow.

👉 *Lưu ý: Nhánh `specs/` thuần túy chứa ngữ nghĩa và kịch bản, không chứa code logic.*

### 2. `tests/` (Triển khai tự động hóa)
Thư mục chứa mã nguồn TypeScript để diễn dịch và chạy các kịch bản trong `specs/`.
- **`step_definitions/`**: Nơi map các câu `Given`, `When`, `Then` sang code chạy thực tế. Trong boilerplate này có sẵn code mẫu cho `api.steps.ts` (kiểm thử API bằng Axios), `web.steps.ts` (kiểm thử Web bằng Playwright) và `mock.steps.ts` (kiểm thử giả lập).
- **`hooks/`**: Chứa các file thiết lập vòng đời của test (Ví dụ: Khởi tạo trình duyệt Playwright trước mỗi Scenario `@web` và đóng nó sau khi chạy xong; dọn dẹp DB).
- **`support/`**: Quản lý biến môi trường, thiết lập `World` của Cucumber để chia sẻ dữ liệu state (biến tạm) giữa các bước trong cùng một bài test một cách type-safe.
- **`interfaces/`**: Định nghĩa cấu trúc dữ liệu chung (Ví dụ: interface của API response) để tái sử dụng trong `step_definitions`.

### 3. `docs/` (Tài liệu hướng dẫn)
Nơi chứa các tài liệu cẩm nang hỗ trợ các thành viên trong team làm quen dự án: cách viết Gherkin, cách viết test API, Web, Mock Data, và cấu trúc hệ thống.

### 4. `reports/` (Living Documentation - Báo cáo số sống động)
Mỗi khi bạn chạy lệnh `npm run test:report`, thư mục này sẽ sinh ra file `report.html`. Đây không chỉ là báo cáo lỗi (fail/pass) mà còn đóng vai trò là "Living Documentation", giúp các bên liên quan theo dõi được phần mềm hiện tại đang đáp ứng những tính năng gì một cách trực quan, đọc trực tiếp từ báo cáo mà không cần rành kỹ thuật.

### 5. Cấu hình nằm ở thư mục gốc (Root Level)
- **`.env` / `.env.example`**: Các file chứa biến cấu hình môi trường bảo mật (URL API, Token...). `.env.example` là file mẫu để hướng dẫn cấu hình cho người mới.
- **`cucumber.cjs`**: Cấu hình cốt lõi của Cucumber runner (khai báo vị trí file feature, file steps, module loader của ESNext/TypeScript, và plugin sinh report).
- **`package.json`**: Định nghĩa thư viện (Dependencies) và các lệnh chạy nhanh (Scripts như `npm run test`, `npm run test:api`).
- **`tsconfig.json`**: Cấu hình bộ biên dịch của TypeScript.
