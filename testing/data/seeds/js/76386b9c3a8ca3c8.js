"use strict";

class B {
  foo() { return 23 }
}

class C extends B {
  bar() { return super[__native_DeoptimizeFunction(C.prototype.bar), "foo"]() }
}
__native_PrepareFunctionForOptimization(C.prototype.bar);

assertEquals(23, new C().bar());
assertEquals(23, new C().bar());
__native_OptimizeFunctionOnNextCall(C.prototype.bar);
assertEquals(23, new C().bar());
