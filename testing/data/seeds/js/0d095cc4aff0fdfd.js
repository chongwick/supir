function set_named_generic() {
  function f() {}
  f.prototype = undefined;
  return f;
}

__native_PrepareFunctionForOptimization(set_named_generic);
let before = set_named_generic();
assertEquals(undefined, before.prototype);
__native_OptimizeFunctionOnNextCall(set_named_generic);
let after = set_named_generic();
assertEquals(undefined, after.prototype);
assertOptimized(set_named_generic);
