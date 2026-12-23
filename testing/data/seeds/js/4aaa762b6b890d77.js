for (var i = 0; i < 1024; ++i) Object.prototype["i" + i] = i;

function foo() {
  [1].pop();
};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
