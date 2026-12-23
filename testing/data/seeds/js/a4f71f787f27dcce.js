function divp4(x) {
  return x / 4;
}

__native_PrepareFunctionForOptimization(divp4);
divp4(8);
divp4(8);
__native_OptimizeFunctionOnNextCall(divp4);
assertEquals(2, divp4(8));
assertEquals(0.5, divp4(2));


function divn4(x) {
  return x / (-4);
}

__native_PrepareFunctionForOptimization(divn4);
divn4(8);
divn4(8);
__native_OptimizeFunctionOnNextCall(divn4);
assertEquals(-2, divn4(8));
// Check for (0 / -x)
assertEquals(-0, divn4(0));


// Check for (kMinInt / -1)
function divn1(x) {
  return x / (-1);
}

__native_PrepareFunctionForOptimization(divn1);
var two_31 = 1 << 31;
divn1(2);
divn1(2);
__native_OptimizeFunctionOnNextCall(divn1);
assertEquals(-2, divn1(2));
assertEquals(-two_31, divn1(two_31));


//Check for truncating to int32 case
function divp4t(x) {
  return (x / 4) | 0;
}

__native_PrepareFunctionForOptimization(divp4t);
divp4t(8);
divp4t(8);
__native_OptimizeFunctionOnNextCall(divp4t);
assertEquals(-1, divp4t(-5));
assertEquals(1, divp4t(5));
assertOptimized(divp4t);

function divn4t(x) {
  return (x / -4) | 0;
}

__native_PrepareFunctionForOptimization(divn4t);
divn4t(8);
divn4t(8);
__native_OptimizeFunctionOnNextCall(divn4t);
assertEquals(1, divn4t(-5));
assertEquals(-1, divn4t(5));
assertOptimized(divn4t);

// Check kMinInt case.
function div_by_two(x) {
  return (x / 2) | 0;
}

__native_PrepareFunctionForOptimization(div_by_two);
div_by_two(12);
div_by_two(34);
__native_OptimizeFunctionOnNextCall(div_by_two);
div_by_two(56);
assertEquals(-(1 << 30), div_by_two(1 << 31));
