class B {
  foo() { return super.bar; }
}

B.prototype.__proto__ = globalThis;
globalThis.bar = "correct value";

let o = new B();

__native_PrepareFunctionForOptimization(B.prototype.foo);
assertEquals("correct value", o.foo());

__native_OptimizeFunctionOnNextCall(B.prototype.foo);
assertEquals("correct value", o.foo());
assertOptimized(B.prototype.foo);

globalThis.bar = "new value";
assertEquals("new value", o.foo());
