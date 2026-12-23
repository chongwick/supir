var a = [42];
function foo() {
  return a.filter(() => true);
}

__native_PrepareFunctionForOptimization(foo);
a[25] = undefined;
var result1 = foo();
assertArrayEquals([42, undefined], result1);
__native_OptimizeFunctionOnNextCall(foo);
var result2 = foo();
assertArrayEquals([42, undefined], result2);
if(__native_IsUndefinedDoubleEnabled()) {
  assertTrue(__native_HasDoubleElements(result2));
}
