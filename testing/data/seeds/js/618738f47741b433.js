const obj = {x: __native_LeakHole()};
function foo() {
  return obj.x;
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
