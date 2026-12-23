(function() {
  const arr = new Uint32Array([2**31]);
  function foo() {
    return (arr[0] ^ 0) + 1;
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(-(2**31) + 1, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(-(2**31) + 1, foo());
})();


// The remaining tests already passed without the bugfix.


(function() {
  const arr = new Uint16Array([2**15]);
  function foo() {
    return (arr[0] ^ 0) + 1;
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(2**15 + 1, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(2**15 + 1, foo());
})();


(function() {
  const arr = new Uint8Array([2**7]);
  function foo() {
    return (arr[0] ^ 0) + 1;
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(2**7 + 1, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(2**7 + 1, foo());
})();


(function() {
  const arr = new Int32Array([-(2**31)]);
  function foo() {
    return (arr[0] >>> 0) + 1;
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(2**31 + 1, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(2**31 + 1, foo());
})();
