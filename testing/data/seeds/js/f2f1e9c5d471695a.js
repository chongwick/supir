function create(x) {
  return { "x": x };
}
function bar(o, y) {
  o.x = "string";
  o.y = y;
}
function foo(x, y) {
  const o = create(x);
  bar(o);
  return o;
}

__native_PrepareFunctionForOptimization(create);
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
