function foo(o) { return __native_ToLength(o.length); }

__native_PrepareFunctionForOptimization(foo);
foo(new Array(4));
foo(new Array(Math.pow(2, 32) - 1));
foo({length: 10});
__native_OptimizeFunctionOnNextCall(foo);
foo({length: 10});
