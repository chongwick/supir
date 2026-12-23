(function TestSliceWithoutParams() {
  let array = [0, 1, 2];

  function f() {
    let array2 = array.slice();
    array2[1] = array2[0];
  }

  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();

  // Assert that the function was not deoptimized.
  assertOptimized(f);
})();

(function TestSliceWithStartZero() {
  let array = [0, 1, 2];

  function f() {
    let array2 = array.slice(0);
    array2[1] = array2[0];
  }

  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();

  // Assert that the function was not deoptimized.
  assertOptimized(f);
})();

(function TestSliceWithStartNonZero() {
  let array = [0, 1, 2];

  function f() {
    let array2 = array.slice(1);
    array2[1] = array2[0];
  }

  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();

  // Assert that the function was not deoptimized.
  assertOptimized(f);
})();

(function TestSliceWithStartZeroEndNonUndefined() {
  let array = [0, 1, 2];

  function f() {
    let array2 = array.slice(0, 1);
    array2[1] = array2[0];
  }

  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();

  // Assert that the function was not deoptimized.
  assertOptimized(f);
})();
