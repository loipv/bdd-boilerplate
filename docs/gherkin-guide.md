# Hướng Dẫn Viết Gherkin & BDD Pattern

Gherkin là ngôn ngữ tự nhiên được sử dụng trong Cucumber để định nghĩa các kịch bản kiểm thử (scenarios). Ưu điểm tuyệt đối của Gherkin là phi kỹ thuật, cho phép Product Owner, BA, DA, và QA có thể cùng đọc và hiểu yêu cầu nghiệp vụ.

Tất cả các file Gherkin trong boilerplate này nên được đặt trong `specs/features/*.feature`.

## 1. Cấu trúc cơ bản của một Feature File

Một file Gherkin luôn bao gồm một `Feature` khai báo ở đầu file, theo sau là nhiều `Scenario`.

```gherkin
Feature: Chức năng Đăng Nhập Hệ Thống

  Là một người dùng hiện tại
  Tôi muốn có hình thức xác thực vào hệ thống
  Để tôi có thể xem các thông tin cá nhân bảo mật

  Scenario: Đăng nhập thành công với tài khoản đúng
    Given Tôi đang ở trang "Đăng Nhập"
    When Tôi nhập Tên Đăng Nhập là "user123"
    And Tôi nhập Mật Khẩu là "P@ssw0rd123"
    And Tôi bấm nút "Đăng Nhập"
    Then Tôi sẽ được chuyển hướng tới trang "Dashboard"
    And Tôi sẽ thấy lời chào "Chào mừng user123" trên màn hình
```

## 2. Ý nghĩa của các Keyword

### `Feature` (Tính Năng)
Mô tả cấp độ cao nhất về chức năng phần mềm, thường đi kèm các dòng mô tả non-technical để đặt ngữ cảnh. Mỗi file `.feature` chỉ có một `Feature`.

### `Scenario` (Kịch Bản)
Một luồng sự kiện cụ thể của Feature. Bất kỳ Feature nào cũng thường có nhiều Scenario, cover các case happy, edge case, và bug case.

### Các Steps: Given / When / Then / And / But
- **`Given` (Giả định)**: Được dùng để thiết lập context ban đầu cho bài Test. Ví dụ: Set up database, set up browser session, chuyển vào 1 trang cho sẵn. Nên KHÔNG bao giờ chứa các thao tác tương tác của người dùng.
- **`When` (Khi)**: Thể hiện thao tác chính (hoạt động) mà người dùng hoặc hệ thống thực hiện. (Bấm nút, Gửi Request, Click element).
- **`Then` (Thì/Kết quả là)**: Khẳng định (Assert) Outcome mong đợi. Nên dùng để kiểm tra sự phản hồi cụ thể của phần mềm thay vì kiểm tra behavior ngầm ẩn.
- **`And`**, **`But`**: Các từ kết nối đứng sau Given, When, hoặc Then. Có giá trị tương đương với keyword đứng ngay trước nó. Giúp câu văn trôi chảy hơn thay vì lặp lại từ Given/When/Then liên tục.

## 3. Background (Kịch bản Nền)

Nếu tất cả các Scenarios trong một Feature đều bắt đầu bằng những Step giống hệt nhau (ví dụ: Log vào admin trước khi test từng phân hệ), bạn có thể gom chúng vào `Background`.

```gherkin
Feature: Quản lý Sản Phẩm

  Background:
    Given Hệ thống đã được cấp phát sạch dữ liệu
    And Tôi được cấp Token quyền Quản Trị Viên (Admin)

  Scenario: Thêm mới 1 sản phẩm
    When Tôi gọi API tạo sản phẩm với mã "SP01"
    Then Sản phẩm đó phải tồn tại trong Database

  Scenario: Xoá 1 sản phẩm
    Given Tôi đã tải trước 1 sản phẩm mã "SP02"
    When Tôi gọi API xoá sản phẩm "SP02"
    Then Sản phẩm đó không nên tồn tại trong Database
```

## 4. Scenario Outline (Kịch bản Tổ hợp Data)

`Scenario Outline` cho phép bạn chạy lặp đi lặp lại cùng một Scenario nhưng với Data từ một bảng `Examples` khác nhau. Giúp cho Gherkin không bị dài và lặp chữ.

```gherkin
Feature: Kiểm tra validation đăng nhập

  Scenario Outline: Đăng nhập thất bại do nhập sai User/Pass
    Given Tôi ở trang "Đăng Nhập"
    When Tôi nhập Username là "<Username>"
    And Tôi nhập Password là "<Password>"
    And Tôi bấm "Submit"
    Then Hệ thống phải báo lỗi "<ErrorMessage>"

    Examples:
      | Username   | Password  | ErrorMessage               |
      | correctUsr | wrong123  | Mật khẩu không chính xác   |
      |            | p@ss      | Tên đăng nhập trống        |
      | admin      |           | Mật khẩu không được trống  |
```
*Lưu ý: Mọi `<biến>` trong câu Scenario Outline sẽ được thay thế bằng chuỗi từ bảng Examples, tạo ra vòng lặp test suite dựa trên tổng số dòng Data.*

## 5. Tags (@)

Tags (Ví dụ: `@api`, `@web`, `@flaky`) dùng để group các Scenario. Boilerplate này tận dụng tag nhằm thực hiện Lifecycle Hooks đặc biệt:
- `@api`: Không setup Browser nhằm chạy nhanh hơn.
- `@web`: Sẽ hook vào file `hooks.ts` để gọi hàm `initBrowser()`.
- Lệnh chạy CLI hỗ trợ chạy riêng các Tags: `npm run test --tags "@web"`
