class A {
  constructor() {
    return globalThis;
  }
}

class B extends A {
  field = 'abc';
  constructor() {
    super();
  }
}

function f() {
  return new B();
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
f();

function g() {
  class C extends A {
    #privateField = 1;
    constructor() {
      super();
    }
  }
  new C();
}

__native_PrepareFunctionForOptimization(g);
g();
g();
__native_OptimizeFunctionOnNextCall(g);
g();
g();
