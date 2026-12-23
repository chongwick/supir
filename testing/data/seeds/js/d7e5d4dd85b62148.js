function foo(x){
  var c = {c: {} === {}};
  if(x) c.c = true;
  return c.c;
}

__native_PrepareFunctionForOptimization(foo);
foo(true);
foo(false);
foo(true);
foo(false);
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(true));
assertFalse(foo(false));
