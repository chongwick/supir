function foo(x) {
  const { a, b, ...rest } = {a:1, b:1, c:1, d:1};
  return rest
}

__native_PrepareFunctionForOptimization(foo);
assertEquals({c:1, d:1}, foo());
assertEquals({c:1, d:1}, foo());
__native_OptimizeMaglevOnNextCall(foo);
assertEquals({c:1, d:1}, foo());
assertMaglevved(foo);
