function foo() {
  const o2 = { };
  function bar(a4) {
    return o2[a4];
  }
  __native_PrepareFunctionForOptimization(bar);
  bar("c" + "c");

  __native_OptimizeMaglevOnNextCall(bar);
  bar("c" + "c");
  bar();
}

__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeMaglevOnNextCall(foo);
foo();
