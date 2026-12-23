function js_func(a, b, c, d, e, f, g, h, i, j, k, l) {
  Object.defineProperty(arguments, "length", { get: function() { throw "error" }});
  return arguments;
}

__native_PrepareFunctionForOptimization(js_func);
js_func(1, 2);
__native_OptimizeFunctionOnNextCall(js_func);
const args = js_func(1, 2);
