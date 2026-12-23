const re = /abc/;

// Move the test method one prototype up.
re.__proto__.__proto__.test = re.__proto__.test;
delete re.__proto__.test;

function foo(s) {
  return re.test(s);
};
__native_PrepareFunctionForOptimization(foo);
assertTrue(foo('abc'));
assertTrue(foo('abc'));
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo('abc'));
assertFalse(foo('ab'));
