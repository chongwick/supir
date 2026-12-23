var s = [,0.1];

function foo(a, b) {
  var x = s[a];
  s[1] = 0.1;
  return x + b;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(2.1, foo(1, 2));
assertEquals(2.1, foo(1, 2));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("undefined2", foo(0, "2"));
