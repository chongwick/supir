function __wrapTC(f, permissive = true) {
  try {
    return f();
  } catch (e) {
  }
}

function foo() {
  const arr = __wrapTC(() => []);
  function bar(arr1) {
    const arr2 = [null,,];
    arr1.forEach(Array.prototype.forEach, arr2);
  }
  __wrapTC(() => bar(arr));
}

__native_PrepareFunctionForOptimization(foo);
foo.apply();
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
