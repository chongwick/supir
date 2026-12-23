function bar(i) {
  if (i == 5) { ThrowSomething(); }
}

function foo(x) {
  let b = x + 2;
  try {
    for (let i = 0; i < 42; i++) {
      b >>= 0.0;
      bar(i);
    }
  } catch(e) {
    return b + 42;
  }
}

__native_NeverOptimizeFunction(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals(49, foo(5.3));
assertEquals(49, foo(5.3));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(49, foo(5.3));
