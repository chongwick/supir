function foo() {
  let v1 = 2000000000;
  v1--;
  let v2 = v1 << v1;
  v2--;
  print(v2);
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
