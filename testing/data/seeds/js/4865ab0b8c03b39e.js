let ta = new Int32Array();
function return_zero() {
  return 0;
}
__native_PrepareFunctionForOptimization(return_zero);
__native_DisableEagerInlining(return_zero);

function foo() {
  let phi = 0;
  for (let i = 0; i < 2; i++) {
    ta[phi];
    let zero = return_zero();
    let y = phi | zero;
    "abc".startsWith("a", y);
    let z = y + 0.5;
    phi = -2147483649;
  }
}
__native_PrepareFunctionForOptimization(foo);

foo();

__native_OptimizeMaglevOnNextCall(foo);
foo();
