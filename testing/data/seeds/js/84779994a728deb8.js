function f() {
  let a = 42n;
  // JSDecrement should be typed as BigInt.
  let b = a--;
  let c = -42n && 42n;
  // JSDecrement was typed as Numeric instead of BigInt so the node could not
  // be eliminated because of possible deoptimization.
  let d = c & a;
};

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
