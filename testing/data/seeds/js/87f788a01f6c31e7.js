function apply(arg) {
  "use strict";
  return arg.apply(this, arguments);
}

function bar() {
  function foo(self, arg) {
    __native_TurbofanStaticAssert(arg === 42);
    return __native_IsBeingInterpreted();
  }
  __native_PrepareFunctionForOptimization(foo);

  return apply(foo, 42);
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(apply);
assertTrue(bar());
assertTrue(bar());
__native_OptimizeFunctionOnNextCall(bar);
assertFalse(bar());
