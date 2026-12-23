function foo(v1) {
  let v2 = 0;
  switch (v1) {
    case 0:
    case 1:
      v2 = 1;
    case 2:
    case 3:
    case 4:
  }
  return v2;
}

let v = 1;
{
  __native_PrepareFunctionForOptimization(foo);
  let expected = foo(0);
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(expected, foo(v));
}
