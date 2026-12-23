class C {
  foo() {
    return super.x;
  }
}


let o = new C();
__native_PrepareFunctionForOptimization(o.foo);
assertEquals(undefined, o.foo());

o.__proto__.__proto__ = new String("bla");
assertEquals(undefined, o.foo());

__native_OptimizeFunctionOnNextCall(o.foo);
assertEquals(undefined, o.foo());
