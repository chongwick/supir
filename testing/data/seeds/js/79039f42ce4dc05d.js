function outer() {
  let x = 0;
  let writer = function(v) { x = v; };

  __native_PrepareFunctionForOptimization(writer);

  function loopFunc() {
    x = 0;
    writer(1);

    if (x !== 1) return 1;

    __native_OptimizeMaglevOnNextCall(writer);
    return 0;
  }

  return loopFunc;
}

let f1 = outer();
let f2 = outer(); // Multiple closures.

f1();
__native_PrepareFunctionForOptimization(f1);
f1();
__native_OptimizeMaglevOnNextCall(f1);

assertEquals(0, f1());
