function* MyGen() {}

function foo() {
  MyGen();
}

__native_PrepareFunctionForOptimization(MyGen);
__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
