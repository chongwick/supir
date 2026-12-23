function foo(o, c) {
  o.x = 1;
  c |= 0;
  if (c) {
    if (!c) {
      o.x = 2;
    }
  }
  __native_TurbofanStaticAssert(o.x === 1);
}

const o = { x: 0 };
__native_PrepareFunctionForOptimization(foo);
foo(o, 1);
foo(o, 0);
__native_OptimizeFunctionOnNextCall(foo);
foo(o, 1);
foo(o, 0);
