function foo(a, b) {
  try {
    b += a.charAt(a = "k" + a);
  } catch (e) {}
}
__native_PrepareFunctionForOptimization(foo);

foo({});
foo("");

__native_OptimizeFunctionOnNextCall(foo);
foo();
