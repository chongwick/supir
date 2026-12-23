var ab = new ArrayBuffer(8);
var i_view = new Int32Array(ab);
i_view[0] = __native_GetHoleNaNUpper();
i_view[1] = __native_GetHoleNaNLower();
var hole_nan = new Float64Array(ab)[0];

var array = [];

function write() {
  array[0] = hole_nan;
};
__native_PrepareFunctionForOptimization(write);
write();
__native_OptimizeFunctionOnNextCall(write);
write();
array[1] = undefined;
assertTrue(isNaN(array[0]));
assertEquals("number", typeof array[0]);
