const obj = { prop: {} };
obj.prop = "str";

function foo(x) {
  const v = x + 1;
  obj.prop = v;
  "a".startsWith("a", v);
  return new Array(v, "x");
}

__native_PrepareFunctionForOptimization(foo);
foo(0x40000000);
__native_OptimizeFunctionOnNextCall(foo);
foo(0x40000000);
