function makeSubclass() {
  class SuperClass {}
  SuperClass.prototype.foo = 123;
  class SubClass extends SuperClass {
    bar() {
      return super.foo;
    }
  }
  return SubClass;
}

let subClass = makeSubclass();
__native_PrepareFunctionForOptimization(subClass.prototype.bar);

// Run 6 times to collect homomorphic feedback (> 4 maps with same handler)
// in the shared feedback vector.
for (let i = 0; i < 6; ++i) {
  subClass = makeSubclass()
  let instance = new subClass();
  instance.bar();
}

__native_OptimizeFunctionOnNextCall(subClass.prototype.bar);
assertEquals(123, new subClass().bar());
