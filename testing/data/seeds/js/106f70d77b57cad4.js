class Base extends Object {
  constructor() {
    return 1;
  }
}

class Derived extends Base {
  constructor() {
    try {
      super();
    } catch (e) {}
    try {
      super();
    } catch (e) {}
    return {};
  }
}

__native_PrepareFunctionForOptimization(Derived);
Reflect.construct(Derived, []);
__native_OptimizeFunctionOnNextCall(Derived);
const result = Reflect.construct(Derived, []);
assertInstanceof(result, Object);
