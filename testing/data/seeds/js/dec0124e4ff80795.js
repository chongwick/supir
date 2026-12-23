var prototype = Object.create(null);
var object = Object.create(prototype);

function foo() { return Object.getPrototypeOf(object); }

__native_PrepareFunctionForOptimization(foo);
assertSame(prototype, foo());
assertSame(prototype, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertSame(prototype, foo());
