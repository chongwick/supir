function foo(c) {
  let i = 0.5;
  let s = 7.3;
  while (i < 42.3) {
    if (c == 25.7) {
      // No feedback so we'll insert a deopt, but it'll trick Maglev to insert a
      // loop phi for {s}.
      s++;
    }
    i += s;
  }
  return s;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(7.3, foo(0));
assertEquals(7.3, foo(0));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(7.3, foo(0));
