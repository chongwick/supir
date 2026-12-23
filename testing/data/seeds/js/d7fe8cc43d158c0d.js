function* gen(inner) {
  yield* inner;
  yield "gen yielded";
}

let calls = 0;
let inner = {
  [Symbol.iterator]() { return this; },
  next() {
    calls++;
    if (calls === 1) {
      return { value: "first", done: false };
    } else if (calls === 2) {
      __native_DeoptimizeFunction(callNext);
      return { value: "second", done: false };
    } else {
      return { value: undefined, done: true };
    }
  }
};

function callNext(g) {
  return g.next();
}

__native_PrepareFunctionForOptimization(callNext);

let g = gen(inner);
callNext(g);

__native_OptimizeMaglevOnNextCall(callNext);

// This lazy deopts.
callNext(g);
assertUnoptimized(callNext);

// Call next from unoptimized code.
let nextYielded = g.next();

assertEquals("gen yielded", nextYielded.value);
