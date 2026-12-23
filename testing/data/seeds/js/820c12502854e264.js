function l(s) {
  return ("xxxxxxxxxxxxxxxxxxxxxxx" + s).toLowerCase();
}

__native_PrepareFunctionForOptimization(l);
l("abcd");
l("abcd");
__native_OptimizeFunctionOnNextCall(l);
l("abcd");

function u(s) {
  return ("xxxxxxxxxxxxxxxxxxxxxxx" + s).toUpperCase();
}

__native_PrepareFunctionForOptimization(u);
u("abcd");
u("abcd");
__native_OptimizeFunctionOnNextCall(u);
u("abcd");
