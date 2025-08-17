import * as E from "fp-ts/Either";
import { pipe } from "fp-ts/lib/function";
/*
Either là một container biểu diễn hai khả năng:

+ Left<E> → biểu thị lỗi (hoặc case thất bại).

+ Right<A> → biểu thị thành công.

👉 Khác với Option, Either giúp giữ thông tin lỗi (thay vì chỉ none).
*/

// Tạo Either
const success = E.right(42);
const failure = E.left("Something went wrong");

type Account = Readonly<{
  balance: number;
  frozen: boolean;
}>;

type Cart = Readonly<{
  item: any[];
  total: number;
}>;

type AccountFrozen = Readonly<{
  type: "AccountFrozen";
  message: string;
}>;

type NotEnoughBalance = Readonly<{
  type: "NotEnoughBalance";
  message: string;
}>;

const pay =
  (amount: number) =>
  (account: Account): E.Either<AccountFrozen | NotEnoughBalance, Account> =>
    account.frozen
      ? E.left({
          type: "AccountFrozen",
          message: "Cannot pay with a frozen account!",
        })
      : account.balance < amount
      ? E.left({
          type: "NotEnoughBalance",
          message: `Cannot pay ${amount} with a balance of ${account.balance}!`,
        })
      : E.right({ ...account, balance: account.balance - amount });

const account1: Account = {
  balance: 70,
  frozen: false,
};

const account2: Account = {
  balance: 30,
  frozen: false,
};

const account3: Account = {
  balance: 100,
  frozen: true,
};

console.log(">>Account 1:", pipe(account1, pay(50))); // { _tag: 'Right', right: { balance: 20, frozen: false } }
console.log(">>Account 2: ", pipe(account2, pay(50))); // {_tag: 'Left',left: { type: 'NotEnoughBalance', message: 'Cannot pay 50 with a balance of 30!'}}
console.log(">>Account 3: ", pipe(account3, pay(50))); // {_tag: 'Left',left: { type: 'AccountFrozen', message: 'Cannot pay with a frozen account!'} }

// match: là hàm để xử lý cả 2 nhánh Left và Right
// VD
const result = E.right(42);
const error = E.left("Invalid value");
const message = E.match(
  (err: string) => `❌ Error: ${err}`,
  (val: number) => `✅ Success: ${val}`
)(result); // error

console.log(message); // "✅ Success: 42"

//  ====

const checkout = (cart: Cart) => (account: Account) =>
  pipe(
    account,
    pay(cart.total),
    E.match(
      (e) => "Handle error...",
      (a) => "Handle success..."
    )
  );

const cart: Cart = { item: [], total: 35 };

console.log(">>Checkout Account 1: ", pipe(account1, checkout(cart))); //  Handle success...
console.log(">>Checkout Account 3: ", pipe(account3, checkout(cart))); //  Handle error...
