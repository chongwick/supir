function A() {
  Object.defineProperty(this, 'x', {
    writable: true,
    enumerable: false, // False!
    configurable: true,
    value: undefined
  });
}

class B extends A {
    x = {};
}

__native_PrepareFunctionForOptimization(B);
let b = new B();
assertEquals(true, b.propertyIsEnumerable("x"));
__native_OptimizeFunctionOnNextCall(B);
b = new B();
assertEquals(true, b.propertyIsEnumerable("x"));
