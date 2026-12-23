class Base {
  constructor(x) {
    this.a = 1;
  }
}

class Derived extends Base {
  constructor(x) {
    try {
      if (x) throw 1;
      super(x);
      throw 2;
    } catch (e) {
      return { caught: e };
    }
  }
}

function foo(x) {
  return new Derived(x);
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(Derived);
__native_PrepareFunctionForOptimization(Base);

for (let i = 0; i < 50; i++) {
  foo(i % 2 === 0);
}

__native_OptimizeMaglevOnNextCall(foo);
foo(false);
