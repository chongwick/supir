console.assert(true);
console.assert("yes");
assertThrows(() => console.assert(false), Error);
assertThrows(() => console.assert(""), Error);
assertThrows(() => console.assert(0), Error);

class CustomError extends Error {}
assertThrows(() => console.assert(false, {
  toString() { throw new CustomError(); }
}), CustomError);
assertThrows(() => console.assert(false, "prefix", {
  toString() { throw new CustomError(); }
}), CustomError);

let args = ["", {}, [], this, Array, 1, 1.4, true, false];

console.log(...args);
console.error(...args);
console.warn(...args);
console.info(...args);
console.debug(...args);

console.time();
console.timeEnd();

console.time("a");
console.timeEnd("a");

assertThrows(() => console.time({
  toString() { throw new CustomError(); }
}), CustomError);

assertThrows(() => console.timeEnd({
  toString() { throw new CustomError(); }
}), CustomError);

assertThrows(() => console.timeLog({
  toString() { throw new CustomError(); }
}), CustomError);

assertThrows(() => console.timeStamp({
  toString() { throw new CustomError(); }
}), CustomError);

console.timeStamp();
args.forEach(each => console.timeStamp(each));

console.trace();
