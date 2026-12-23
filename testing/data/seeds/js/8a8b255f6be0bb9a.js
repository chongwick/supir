function foo(x, y) {
  const v = (x === y);
  __native_TurbofanStaticAssert(((v === true) === v));
  __native_TurbofanStaticAssert((!(v === false) === v));
};
__native_PrepareFunctionForOptimization(foo);
foo(1, 2);
foo(2, 3);
__native_OptimizeFunctionOnNextCall(foo);
foo(3, 4);
