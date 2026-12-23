function bar(a, b) {
  __native_DeoptimizeFunction(foo);
}

function foo(a) {
  bar('@@' + a + '~~');
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo('a');
foo('a');

__native_OptimizeFunctionOnNextCall(foo);
foo('a');
