function foo(cond, v1, v2) {
  cond = cond | 0;
  var a = cond == 1 ? v1 : v2;
  if(cond == 1) {
    __native_TurbofanStaticAssert(a == v1);
  } else {
    __native_TurbofanStaticAssert(a == v2);
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(1, 10, 20); foo(2, 30, 40);
__native_OptimizeFunctionOnNextCall(foo);
foo(1, 10, 20); foo(2, 30, 40);
