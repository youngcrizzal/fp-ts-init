// example.ts
import { flow, pipe } from "fp-ts/function";
/*1. Pipe & flow  */

// Pipe
const size = (s: string) => s.length;
const doubleSize = (size: number) => size * 2;
const isAtLeast4 = (n: number) => n >= 4;

const check = (input: string) => {
  const newSize = size(input);
  const doubleSizeResult = doubleSize(newSize);
  return isAtLeast4(doubleSizeResult);
};

console.log("check :", check);

console.log(">>Pipe: ", pipe("Hello", size, doubleSize, isAtLeast4));

// Flow
const validate = flow(size, isAtLeast4);
console.log(">>Flow: ", validate("Vietnam"));
