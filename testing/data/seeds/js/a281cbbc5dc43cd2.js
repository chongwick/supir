var ab = new ArrayBuffer(8);
var i_view = new Int32Array(ab);
i_view[0] = __native_GetHoleNaNUpper();
i_view[1] = __native_GetHoleNaNLower();
var doubles = new Float64Array(ab);  // kHoleNaN
assertTrue(isNaN(doubles[0]));

var prototype = [2.5, 2.5];
var array = [3.5, 3.5];
array.__proto__ = prototype;
assertTrue(__native_HasDoubleElements(array));

function boom(index) {
  array[index] = doubles[0];
  return array[index];
};
__native_PrepareFunctionForOptimization(boom);
assertTrue(isNaN(boom(0)));
assertTrue(isNaN(boom(0)));
assertTrue(isNaN(boom(0)));

// Test hydrogen
__native_OptimizeFunctionOnNextCall(boom);
assertTrue(isNaN(boom(0)));
assertTrue(isNaN(boom(0)));
assertTrue(isNaN(boom(0)));
