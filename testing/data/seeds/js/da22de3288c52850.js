function foo() {
  Object.defineProperty(this, "x", {
    configurable: true,
    enumerable: true,
    set: assertUnreachable,
  });
}

class C extends foo {
  x = 153;
}

__native_PrepareFunctionForOptimization(C);
var c = new C();
assertEquals(Object.getOwnPropertyDescriptor(c, "x").value, 153);
__native_OptimizeFunctionOnNextCall(C);
var c = new C();
assertEquals(Object.getOwnPropertyDescriptor(c, "x").value, 153);
