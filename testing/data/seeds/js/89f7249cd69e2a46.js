class A {
    foo() {
        return 42;
    }
};
class B extends A {
  bar() {
    return super.foo();
  }
};
class C {
  foo() {
      return 24;
  }
};

var o = new B();

__native_PrepareFunctionForOptimization(o.bar);
assertEquals(o.bar(), 42);

__native_OptimizeMaglevOnNextCall(o.bar);
assertEquals(o.bar(), 42);
assertMaglevved(o.bar);

// This should deopt.
o.__proto__.__proto__ = new C();
assertEquals(o.bar(), 24);
assertNotMaglevved(o.bar);
