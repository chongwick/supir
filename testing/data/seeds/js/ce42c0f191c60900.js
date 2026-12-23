function foo() {
  foo.bind();
  foo.__proto__ = class {};
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
foo();
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
