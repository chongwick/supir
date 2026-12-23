function TestNonSmiArrayLength() {
  function f(a) {
    return a.length+1;
  }

  __native_PrepareFunctionForOptimization(f);

  var a = [];
  a.length = 0xFFFF;
  assertSame(0x10000, f(a));
  assertSame(0x10000, f(a));

  __native_OptimizeFunctionOnNextCall(f);
  a.length = 0xFFFFFFFF;
  assertSame(0x100000000, f(a));
}

TestNonSmiArrayLength();
