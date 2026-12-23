function foo(param) {
  let val1 = 0x7fffffff
  var val2 = param & -5e-324;
  val1 += param;
  return val1 & 0x7fffffff | val2;
}
__native_PrepareFunctionForOptimization(foo);
foo(1);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(2147483645, foo(-1.9));
