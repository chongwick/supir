async function foo(x) {
  let res = 0;
  for (let i = 0; i < x; i++) {
    if (i % 2 == 0) {
      res += await i;
    }
  }
  return res;
}

__native_PrepareFunctionForOptimization(foo);
foo(4).then(function(result) {
  assertEquals(2, result);

  __native_OptimizeFunctionOnNextCall(foo);
  foo(4).then((result) => assertEquals(2, result));
});
