class Base {
  constructor() {
    this.x = 1;
  }
}

class Derived extends Base {
  constructor() {
    super();
  }
}

// Feed a bound function as new.target
// to the profiler, so HeapObjectMatcher
// can find it.
__native_PrepareFunctionForOptimization(Derived);
Reflect.construct(Derived, [], Object.bind());
__native_OptimizeFunctionOnNextCall(Derived);
new Derived();
