function foo(c, o) {
  let phi = c ? o.x : 15.2;
  return phi + 2.7;
}

let o = { x : 42 };
o.x = 25;

__native_PrepareFunctionForOptimization(foo);
assertEquals(27.7, foo(true, o));
assertEquals(17.9, foo(false, o));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(27.7, foo(true, o));
assertEquals(17.9, foo(false, o));
