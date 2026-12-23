function mk() {
  return function() {};
}
assertInstanceof(mk(), Function);
assertInstanceof(mk(), Function);

// Setup constant function using above closures.
var o = {};
o.func = mk();

// Optimize object comparison with new-space RHS.
function cmp(o, f) {
  return f === o.func;
};
__native_PrepareFunctionForOptimization(cmp);
assertTrue(cmp(o, o.func));
assertTrue(cmp(o, o.func));
__native_OptimizeFunctionOnNextCall(cmp);
assertTrue(cmp(o, o.func));
