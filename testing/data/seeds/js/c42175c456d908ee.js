function foo(o) {
  try {
    o.charAt(o = "k" + o);
  } catch (e) {}
}
__native_PrepareFunctionForOptimization(foo);

foo({});
foo("");

__native_OptimizeFunctionOnNextCall(foo);
foo("");
