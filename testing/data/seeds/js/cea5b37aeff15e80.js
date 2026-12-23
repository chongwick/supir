class Base {}

class DerivedBeforeSuper extends Base {
  constructor() {
    const stack = new Error().stack;
    assertTrue(typeof stack === 'string' && stack.length > 0);
    super();
  }
}

class DerivedCapturedThis extends Base {
  constructor() {
    const capture = () => this;
    const stack_before = new Error().stack;
    assertTrue(typeof stack_before === 'string' && stack_before.length > 0);
    super();
    const stack_after = new Error().stack;
    assertTrue(typeof stack_after === 'string' && stack_after.length > 0);
    assertSame(this, capture());
  }
}

function test() {
  new DerivedBeforeSuper();
  new DerivedCapturedThis();
}

__native_PrepareFunctionForOptimization(DerivedBeforeSuper);
__native_PrepareFunctionForOptimization(DerivedCapturedThis);
__native_PrepareFunctionForOptimization(test);
test();
test();
__native_OptimizeFunctionOnNextCall(DerivedBeforeSuper);
__native_OptimizeFunctionOnNextCall(DerivedCapturedThis);
__native_OptimizeFunctionOnNextCall(test);
test();
