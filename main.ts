import * as E from "fp-ts/Either";
import { pipe } from "fp-ts/lib/function";

// tryCatch:  được dùng để bọc một đoạn code có thể throw exception thành Either
/*

E.tryCatch(
  () =>  code có thể throw ,
  (e) =>  cách chuyển error e thành Left 
)

*/

const jsonParse = (text: string): E.Either<Error, unknown> =>
  E.tryCatch(() => JSON.parse(text), E.toError);

console.log(">>Right: ", jsonParse('{"foo": "bar"}'));
console.log(">>Left: ", jsonParse("{invalid}"));

// tryCatchK: bọc một hàm có thể throw để biến nó thành một hàm trả về Either

/*

E.tryCatchK(
  (args...) =>  code có thể throw ,
  (e) =>  map error 
)

*/

type JsonParseError = Readonly<{
  type: "JsonParseError";
  error: Error;
}>;

const jsonParse2: (text: string) => E.Either<JsonParseError, unknown> =
  E.tryCatchK(JSON.parse, (e) => ({
    type: "JsonParseError",
    error: E.toError(e),
  }));

console.log(">>Right: ", jsonParse2('{"foo": "bar"}'));
console.log(">>Left: ", jsonParse2("{invalid}"));
