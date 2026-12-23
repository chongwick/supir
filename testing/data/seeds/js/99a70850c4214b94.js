var buf = new Float32Array(1);

function fill() {
  buf[0] = 0;
};

// Have single precision zero set.
__native_PrepareFunctionForOptimization(fill);
fill();
__native_OptimizeFunctionOnNextCall(fill);
fill();

var array = Array(2).fill(0);

assertEquals(0, array[1])
array[1] = 0.5;
assertEquals(0.5, array[1]);
