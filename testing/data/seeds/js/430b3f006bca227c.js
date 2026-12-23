function foo() {};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();

assertOptimized(foo);

// Unlink the function.
__native_DeoptimizeFunction(foo);

assertUnoptimized(foo);

foo();

assertUnoptimized(foo);
