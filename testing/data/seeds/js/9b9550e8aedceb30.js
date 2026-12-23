function test() {
  const array = [];
  function foo(o) {
    o.prop1 = o;
    o.prop2 = 1.797;
  }
  __native_PrepareFunctionForOptimization(foo);
  foo.prop3 = foo;
  foo(foo);
  foo(array);
}
__native_PrepareFunctionForOptimization(test);
test();
test();
__native_OptimizeMaglevOnNextCall(test);
test();
