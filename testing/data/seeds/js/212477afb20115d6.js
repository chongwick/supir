var s = Symbol("foo");

var o = {
  [s]: "bar",
}

function get(obj, key) {
  return obj[key];
}

__native_PrepareFunctionForOptimization(get);
assertEquals("bar", get(o, s));
get(o, s);
get(o, s);

__native_OptimizeFunctionOnNextCall(get);
assertEquals("bar", get(o, s));

assertOptimized(get);

get(o, "funny");
assertUnoptimized(get);
