function foo() {
  return v.length + 1;
}

__native_PrepareFunctionForOptimization(foo);
var v = [];
foo();
v.length = 0xFFFFFFFF;

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(4294967296, foo());
