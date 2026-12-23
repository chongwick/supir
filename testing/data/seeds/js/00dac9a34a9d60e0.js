function foo(...{ a: x }) {
  return arguments.length;
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
