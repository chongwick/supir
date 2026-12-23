function bar() {}
__native_NeverOptimizeFunction(bar);

const offset = 0x1fffffff;

function foo() {
  let arr = [3.3, 4.5];

  arr[offset] = 3.35;

  bar();
}

__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
