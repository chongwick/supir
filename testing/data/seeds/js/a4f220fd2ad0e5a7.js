function Bar() {}
var Foo = Bar.bind(null);

// TurboFan will optimize this to false via constant-folding the
// OrdinaryHasInstance call inside Function.prototype[@@hasInstance].
function foo() { return 1 instanceof Foo; }

__native_PrepareFunctionForOptimization(foo);
assertEquals(false, foo());
assertEquals(false, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(false, foo());
