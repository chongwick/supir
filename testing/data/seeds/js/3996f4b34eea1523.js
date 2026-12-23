function foo(a, i) { return a[i]; }

__native_PrepareFunctionForOptimization(foo);
var a = ['one', , 'three'];
foo(a, 0);
foo(a, 0);
foo(a, 0);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo(a, 1));
assertOptimized(foo);

// Whereas if we disrupt the prototype chain...
Array.prototype[1] = 'cow';
assertUnoptimized(foo);
assertEquals('cow', foo(a, 1));
