var o = {
  "foo": "bar",
}

function get(obj, key) {
  return obj[key];
}

__native_PrepareFunctionForOptimization(get);
get(o, "foo");
get(o, "foo");
get(o, "foo");

__native_OptimizeFunctionOnNextCall(get);
get(o, "foo");

assertOptimized(get);
