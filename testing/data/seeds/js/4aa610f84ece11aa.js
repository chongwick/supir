function foo(c, o) {
  let phi = c ? o.x : 45;
  return phi + 2;
}

let o = { x : 42 };
o.x = 25;

__native_PrepareFunctionForOptimization(foo);
assertEquals(27, foo(true, o));
assertEquals(47, foo(false, o));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(27, foo(true, o));
assertEquals(47, foo(false, o));
