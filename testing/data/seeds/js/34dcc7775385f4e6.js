let o = { "a" : 42, "b": 17, "c": 1 };

function load_const_key(k) {
  return o[k];
}

__native_PrepareFunctionForOptimization(load_const_key);
assertEquals(42, load_const_key("a"));
__native_OptimizeFunctionOnNextCall(load_const_key);
assertEquals(42, load_const_key("a"));
assertOptimized(load_const_key);
assertEquals(17, load_const_key("b"));
assertUnoptimized(load_const_key);
var c = "c";
o[c];
assertEquals(1, load_const_key(c));
__native_OptimizeFunctionOnNextCall(load_const_key);
assertEquals(1, load_const_key(c));
