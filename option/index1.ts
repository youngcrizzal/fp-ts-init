// example.ts
import {
  none,
  Option,
  some,
  match,
  getOrElse,
  getOrElseW,
  matchW,
  fromNullable,
} from "fp-ts/Option";
import { pipe, flow } from "fp-ts/function";

const inverse = (x: number): Option<number> => {
  return x === 0 ? none : some(1 / x);
};

// 1. Match: xu ly 2 case voi value: None & No None
// const safeInverse = (x: number): number => {
//   return pipe(
//     x,
//     inverse,
//     match(
//       () => 0,
//       (ix) => ix
//     )
//   );
// };

// 2. GetOrElse: fallback value
// const safeInverse = (x: number): number => {
//   return pipe(
//     x,
//     inverse,
//     getOrElse(() => 0)
//   );
// };

// 3. GetOrElseW

// const op1: Option<number> = some(42);
// const op2: Option<number> = none;

// pipe(
//   op1,
//   getOrElseW(() => {
//     return "String value"; // string
//   }) // Kết quả: number | string
// ); // → 42

// pipe(
//   op2,
//   getOrElseW(() => {
//     return "Không có";
//   }) // → 'Không có'
// );

// // 4. MatchW:
// const printResult = matchW(
//   () => "Không tìm thấy", // none: string
//   (n: number) => n * 2 // some: number
// );

// console.log(">>MatchW:", pipe(op1, printResult));

// From nullable
const value1: number | null = 3;
const value2: number | null = null;

fromNullable(value1);

// Tu hoc
const test: Option<number> = some(30);
console.log(
  ">>Check: ",
  pipe(
    test,
    matchW(
      () => 0,
      (x) => x
    ),
    inverse,
    getOrElseW(() => "12")
  )
);
