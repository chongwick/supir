function maybeThrow(maybe) {
  if (maybe) { throw 'lol'; }
}
__native_NeverOptimizeFunction(maybeThrow);

let double_arr = [1.5, 2.5, /* hole */, 3.5, 4.5];

function foo(n, throwEarly) {
  let b = double_arr[n];
  try {
    maybeThrow(throwEarly);
    b = 42;
    maybeThrow(!throwEarly);
  } catch(e) {
    return b;
  }
  assertUnreachable();
}
__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo(1, false));
assertEquals(2.5, foo(1, true));
assertEquals(42, foo(2, false));
assertEquals(undefined, foo(2, true));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42, foo(1, false));
assertEquals(2.5, foo(1, true));
assertEquals(42, foo(2, false));
assertEquals(undefined, foo(2, true));
assertOptimized(foo);
