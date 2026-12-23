let dummy;

function inner(a, b) {
  try {
    return Math.floor(a / b);
  } catch (e) {}
}

function outer() {
  return inner();
}

__native_PrepareFunctionForOptimization(outer);
inner("4");
outer();
__native_OptimizeMaglevOnNextCall(outer);
assertEquals(NaN, outer());
