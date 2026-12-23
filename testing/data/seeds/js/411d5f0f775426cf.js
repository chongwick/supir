function runNearStackLimit(f) {
  function t() {
    try {
      return t();
    } catch (e) {
      return f();
    }
  }
  return t();
}

function nop() {}
function try_nop() {
  try {
    nop();
  } catch (e) {}
}

// This forces the feedback in the catch block inside try_nop to
// indicate that the block was used. This avoids Maglev to just
// add a soft deopt.
runNearStackLimit(try_nop);
runNearStackLimit(try_nop);

function foo() {
  for (let i = 0; i < 5; i++) {
    try_nop();
  }
}

__native_PrepareFunctionForOptimization(nop);
__native_PrepareFunctionForOptimization(try_nop);
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
