function C(a, b) {
  this.a = a;
  this.b = b;
}

var c = new C(42, 4.2);
var cc = new C(4.2, 42);

function foo() { return cc.a }

__native_PrepareFunctionForOptimization(foo);
assertEquals(4.2, foo());

// Transition representation of 'a' from Double to Tagged.
Object.defineProperty(c, 'a', { value: undefined });

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(4.2, foo());
