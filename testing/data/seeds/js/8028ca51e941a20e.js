function fun_with_inner(x) {
  let v = 42;
  function inner() {
    v += 3;
    return x + v;
  }
  let r1 = inner();
  v += 2;
  let r2 = inner();
  return r1 + r2;
}

__native_PrepareFunctionForOptimization(fun_with_inner);
assertEquals(105, fun_with_inner(5));
assertEquals(105, fun_with_inner(5));
__native_OptimizeFunctionOnNextCall(fun_with_inner);
assertEquals(105, fun_with_inner(5));
