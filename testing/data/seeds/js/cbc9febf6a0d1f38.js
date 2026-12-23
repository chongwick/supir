function foo(){
  const xs = new Uint16Array(3775336418);
  return xs[-981886074];
}

var skip = false;
try {
  new Uint16Array(3775336418);
} catch (e) {
  if (/Array buffer allocation failed/.test(e.message)) {
    skip = true;  // We don't have enough memory, just skip the test.
  }
}

if (!skip) {
  __native_PrepareFunctionForOptimization(foo);
  foo();

  assertEquals(undefined, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(undefined, foo());
}
