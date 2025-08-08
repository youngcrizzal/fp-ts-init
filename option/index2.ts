// Option map, flatten, chain
import { pipe } from "fp-ts/function";
import {
  chain,
  flatten,
  fromPredicate,
  map,
  none,
  some,
  getOrElse,
  getOrElseW,
} from "fp-ts/Option";
// 1.Map: Change value in Some, only works is Some
const result1 = map((x: number) => x * 2)(some(5));
const result2 = map((x: number) => x * 2)(none);

// 2. Flatten: Unwrap nested Option. Eg: Option<Option<A>>

const nested = some(some(10));
const flat = flatten(nested);

const nestedNone = some(some(some(none)));
const flatNone = flatten(nestedNone);

// 3. chain: map + flatten
/*
- Giống như flatMap trong JavaScript, hay bind trong Haskell.
- Sử dụng khi bạn muốn:
+ Lấy giá trị trong Some
+ Gọi 1 hàm có thể thất bại (trả về Option<B>)
+ Tự động xử lý none mà không bị lồng Option<Option<B>>
*/

const inverse = (x: number) => (x === 0 ? none : some(1 / x));
const sqrt = (x: number) => (x < 0 ? none : some(Math.sqrt(x)));

// dùng chain để nối các bước có thể thất bại
const result = pipe(some(4), chain(inverse), chain(sqrt));

// 4. fromPredicate: chuyển một giá trị “có điều kiện” thành Option
const isEven = (n: number) => n % 2 === 0;

const saferEven = fromPredicate(isEven);

console.log("saferEven(4): ", saferEven(4));
console.log("saferEven(3): ", saferEven(3));

// Test
const test = pipe(
  5,
  fromPredicate((x) => x >= 0),
  map((x) => x * 2),
  getOrElse(() => 0)
);

const test2 = pipe(
  0,
  fromPredicate((x) => x >= 0),
  map((x) => x * 2),
  getOrElseW(() => "Invalid")
);

console.log("test: ", test);
console.log("test2: ", test2);
