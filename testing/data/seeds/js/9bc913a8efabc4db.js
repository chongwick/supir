const A = class A extends Array {
  constructor() {
    super();
    this.y = 1;
  }
};

function foo(x) {
  var a = new A();
  if (x) return a.y;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo(false));
assertEquals(undefined, foo(false));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo(false));
assertEquals(1, foo(true));
