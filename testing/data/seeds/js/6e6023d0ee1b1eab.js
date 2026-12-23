var __caught = 0;
function foo() {
  try {
    "".startsWith(/a/);
  } catch (e) {
    __caught++;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
assertEquals(__caught, 2);
