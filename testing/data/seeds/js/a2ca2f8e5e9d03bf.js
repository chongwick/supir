function* inner() {
  yield "inner 1";
  yield "inner 2";
}

function* outer() {
  yield "outer 1";
  let v = yield* inner();
  yield v;
}

function test(g) {
  try {
    return g.next();
  } catch (e) {}
}

__native_PrepareFunctionForOptimization(test);
let g = outer();
assertEquals("outer 1", test(g).value);

__native_OptimizeMaglevOnNextCall(test);
assertEquals("inner 1", test(g).value);
assertOptimized(test);

// Deoptimize while outer generator is suspended inside yield*:
__native_DeoptimizeFunction(test);
assertEquals("inner 2", test(g).value);

let res = test(g);
assertEquals(undefined, res.value);
assertEquals(false, res.done);
