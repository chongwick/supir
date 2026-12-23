function foo(a, b, c) {
  // Use a, b, c from arguments to prevent constant folding.

  // JavaScript semantics require that we don't do FMA (fused multiply-add)
  // here. In particular, we need to first round (a * b) and then round the
  // result of the +, instead of rounding only once at the end.
  return (a * b) + c;
}

let a = 1 + Math.pow(2, -28);
let b = 1 - Math.pow(2, -28);
let c = -1;

__native_PrepareFunctionForOptimization(foo);
let res1 = foo(a, b, c);
__native_OptimizeFunctionOnNextCall(foo);
let res2 = foo(a, b, c);

assertEquals(res1, res2);
