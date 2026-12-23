let val = -1;
function foo() {
  val += 2147483648;
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
assertEquals(val, 4294967295);
