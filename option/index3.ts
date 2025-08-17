import { pipe } from "fp-ts/lib/function";
import * as O from "fp-ts/Option";

/*
 alt: cung cấp một Option fallback nếu giá trị hiện tại là none. “nếu không có gì thì thử cái khác”
*/

type Movie = Readonly<{
  title: string;
  releaseYear: number;
  ratingPosition: number;
  award?: string;
}>;

const movie1: Movie = {
  title: "The Kingdom of Monads",
  releaseYear: 2023,
  ratingPosition: 1,
  award: "Oscar",
};

const movie2: Movie = {
  title: "Natural Transformation",
  releaseYear: 2023,
  ratingPosition: 3,
};

const movie3: Movie = {
  title: "Natural Transformation",
  releaseYear: 2023,
  ratingPosition: 74,
};

const getMovieAwardHighlight = (movie: Movie): O.Option<string> =>
  pipe(
    movie.award,
    O.fromNullable,
    O.map((award) => `Awarded with: ${award}`)
  );

const getMovieTop10Highlight = (movie: Movie): O.Option<string> =>
  pipe(
    movie,
    O.fromPredicate(({ ratingPosition }) => ratingPosition <= 10),
    O.map(({ ratingPosition }) => `In TOP 10 at position ${ratingPosition}`)
  );

const getMovieHighlight = (movie: Movie): string =>
  pipe(
    movie,
    getMovieAwardHighlight,
    O.alt(() => getMovieTop10Highlight(movie)), // Nếu giá trị trước đó (getMovieAwardHighlight) là none, thì lấy giá trị trong hàm alt
    O.getOrElse(() => `Released in ${movie.releaseYear}`) // Nếu giá trị trong alt là none thì lấy fallback này
  );

console.log("Movie 1: ", getMovieHighlight(movie1));
console.log("Movie 2", getMovieHighlight(movie2));
console.log("Movie 3", getMovieHighlight(movie3));
