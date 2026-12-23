function foo(o) {
  return o.x;
}

let s1 = new String("abc");
s1.x = 42;

let s2 = new String("def");
s2.y = 17;

__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo(s1));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo(s2));
