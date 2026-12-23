try {
  const obj = { 'i': 1096432812 };
  const arr = new Int8Array(obj.i+1);

  function foo() {
      arr[obj.i];
  }

  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
} catch (e) {
  assertTrue(e instanceof RangeError);
  assertEquals('Array buffer allocation failed', e.message);
}
