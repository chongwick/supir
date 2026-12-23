class A extends Object {
  constructor(b) {
    super();
    this.x = b;
    this.y = 42;
  }
}

class B extends A {
  constructor(b) {
    super(b);
    this.z = 12;
  }
}

__native_PrepareFunctionForOptimization(B);
let o = new B();
__native_OptimizeFunctionOnNextCall(B);
assertEquals(o, new B());
assertOptimized(B);
