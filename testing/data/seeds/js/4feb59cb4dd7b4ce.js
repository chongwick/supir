class Base {
  constructor() { this.x = 1; }
}
Object.setPrototypeOf(Base, new Proxy(function() {}, {}));

class Derived extends Base {
  constructor() { super(); }
}

function f() { return new Derived(); }

__native_PrepareFunctionForOptimization(Derived);
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
const o = f();
assertEquals(1, o.x);
assertOptimized(f);
