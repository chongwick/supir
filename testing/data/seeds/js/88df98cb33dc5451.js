function bar(i, stop_target) {
  if (i == stop_target) { throw "blah" }
}
__native_NeverOptimizeFunction(bar);

function foo(stop_target) {
  let t = 0;
  try {
    for (let i = 1; i != -2147483648; i = (i + -1) & 0xffffffff) {
      t ^= i;
      bar(i, stop_target);
    }
  } catch(e) {  }
  return t;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(-6, foo(-5));
assertEquals(-6, foo(-5));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(-6, foo(-5));
