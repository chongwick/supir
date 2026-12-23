const array = [42, 2.1];  // non-stable map (PACKED_DOUBLE)
let b = false;

function f() {
  if (b) array[100000] = 4.2;  // go to dictionary mode
  return 42;
};
__native_NeverOptimizeFunction(f);

function includes() {
  return array.includes(f());
};
__native_PrepareFunctionForOptimization(includes);
assertTrue(includes());
assertTrue(includes());
__native_OptimizeFunctionOnNextCall(includes);
assertTrue(includes());
b = true;
assertTrue(includes());
