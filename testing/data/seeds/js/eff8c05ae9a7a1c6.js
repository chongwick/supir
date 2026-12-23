function call(cb) {
  return cb.call(this, 42);
}

function bar() {
  function foo(arg) {
    __native_TurbofanStaticAssert(arg === 42);
    return __native_IsBeingInterpreted();
  }
  __native_PrepareFunctionForOptimization(foo);

  return call(foo);
}


__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(call);
assertTrue(bar());
assertTrue(bar());
__native_OptimizeFunctionOnNextCall(bar);
assertFalse(bar());
