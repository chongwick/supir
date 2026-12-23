function createArray(x) { return new Array(x, 1.1); }

// Construct the hole-pattern float64:
const dv = new DataView(new ArrayBuffer(8));
dv.setUint32(0, 0xFFF7FFFF, true);
dv.setUint32(4, 0xFFF7FFFF, true);
const x = dv.getFloat64(0, true);

__native_PrepareFunctionForOptimization(createArray);
let xs = createArray(x);
assertArrayEquals([NaN, 1.1], xs);

__native_OptimizeFunctionOnNextCall(createArray);
xs = createArray(x);
assertArrayEquals([NaN, 1.1], xs);
