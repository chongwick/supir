var a = [, 2.121736758e-314];

function foo() { return a[1]; }

__native_PrepareFunctionForOptimization(foo);
assertEquals(2.121736758e-314, foo());
assertEquals(2.121736758e-314, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(2.121736758e-314, foo());
