"use strict";

function f0() {
  return f1('literal', true);
};
__native_PrepareFunctionForOptimization(f0);
function f1(x, y) {
  return f2(x, y);
}

// Because it's strict, f2 has an environment containing only the constants
// undefined, 'literal', and false.  Bug 1423 would cause environment
// iteration to stop early.
//
// Bug manifests as UNREACHABLE code (due to an unallocated register) in
// debug builds.
function f2(x, y) {
  if (y) {
    if (f3(x, 'other-literal')) {
      return 0;
    } else {
      return 1;
    }
  } else {
    return 2;
  }
}

function f3(x, y) {
  return x === y;
}

for (var i = 0; i < 5; ++i) f0();
__native_OptimizeFunctionOnNextCall(f0);
assertEquals(1, f0());
