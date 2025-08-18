1. Pipe

- chuyền dữ liệu qua chuỗi các hàm
- "chạy" dữ liệu

2. Flow

- tạo hàm ghép từ nhiều hàm nhỏ
- "xây" hàm

3. Option

- Option trong fp-ts là cách an toàn để xử lý giá trị có thể không tồn tại, thay vì dùng null hoặc undefined trực tiếp.
- Mục tiêu của Option
  Đại diện cho giá trị có thể có hoặc không có:

  - some(value) → có giá trị
  - none → không có giá trị

- `match`:
  - Giống như switch-case hay if-else cho 1 giá trị, dùng để xử lý rõ ràng từng trường hợp của Option
  - match(() => { Xử lý giá trị None }, () => {Xử lý logic giá trị tồn tại})
- `getOrElse`: Trả về giá trị thật nếu có, hoặc mặc định nếu không có.
  - getOrElse(() => defaultValue)
- `getOrElseW`: Giống getOrElse nhưng:

  - Cho phép trả về một kiểu khác với kiểu trong some
  - Hữu ích khi kiểu mặc định khác kiểu giá trị gốc

- `matchW`: Tương tự match, nhưng cho phép các nhánh trả về kiểu khác nhau, và TypeScript tự suy luận kiểu kết hợp.

- `fromNullbale`: biến đổi giá trị có kiểu giá trị A hoặc null hoặc undefined thành `Option<A>`

- `map`: Biến đổi giá trị bên trong Some. Giống như Array.map – nhưng chỉ hoạt động nếu là Some.

- `chain`: map + faltten

- `fromPredicate`: chuyển một giá trị “có điều kiện” thành Option
- `alt`: cung cấp một Option fallback nếu giá trị hiện tại là none. “nếu không có gì thì thử cái khác”

4. Either:

- Either là một container biểu diễn hai khả năng:

  - `Left<E>` → biểu thị lỗi (hoặc case thất bại).
  - `Right<A>` → biểu thị thành công.

- 👉 Khác với Option, Either giúp giữ thông tin lỗi (thay vì chỉ none).

- `match`: là hàm để xử lý cả 2 nhánh Left(lỗi) và Right(thành công) 👉 Nó giống như if/else nhưng dành cho Either.

- `tryCatch`: được dùng để bọc một đoạn code có thể throw exception thành Either.

  - Nếu chạy thành công → Right(result)
  - Nếu throw lỗi → Left(error)

  👉 Giúp loại bỏ try/catch imperative, thay vào đó lỗi được đưa vào Either và có thể xử lý thuần functional.

- `tryCatchK`: Nếu `tryCatch` bọc một expression có thể throw,
  thì `tryCatchK` (K = Kleisli) bọc một hàm có thể throw để biến nó thành một hàm trả về Either.

  👉 Nói cách khác:

  - `tryCatch`: dùng 1 lần cho 1 đoạn code.

  - `tryCatchK`: tạo ra một hàm an toàn dùng lại được nhiều lần.
