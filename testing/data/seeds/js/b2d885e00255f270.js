obj = new Uint8ClampedArray(10);

// Test that undefined gets properly clamped in Crankshafted pixel array
// assignments.
function set_pixel(obj, arg) {
  obj[0] = arg;
};
__native_PrepareFunctionForOptimization(set_pixel);
set_pixel(obj, 1.5);
set_pixel(obj, NaN);
__native_OptimizeFunctionOnNextCall(set_pixel);
set_pixel(obj, undefined);
set_pixel(obj, undefined);

assertEquals(0, obj[0]);
