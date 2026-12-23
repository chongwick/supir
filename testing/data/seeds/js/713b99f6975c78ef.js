Object.defineProperty(Number.prototype, "v", { get: constructor });
function get_v(num) {
  return num.v;
}

let n = new Number(42);
__native_PrepareFunctionForOptimization(get_v);
get_v(n);
get_v(n);
__native_OptimizeFunctionOnNextCall(get_v);
get_v(n);
