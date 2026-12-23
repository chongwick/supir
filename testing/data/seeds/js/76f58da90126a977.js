function foo(a) {
  // Doing random things to add entries in the feedback vector before the
  // GetTemplateObject entry.
  a + 3;
  a - 3;

  if (a == 5) {
    // Feedback not collected. Maglev will insert a GetTemplateObject followed
    // by an unconditional deopt.
    return ````;
  } else {
    return 17;
  }
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(17, foo(42));
assertEquals(17, foo(42));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(17, foo(42));
assertThrows(() => foo(5), TypeError, '"" is not a function');
