const kValues = [
  1, -1, 0.5, 2, 1.25, 3, 16, 65536, Infinity, NaN,
  2 ** -16, 2 ** -1022,  // fli.d entries 2 and 1
  2 ** -126,             // fli.s entry 1, but not an fli.d entry
  0.1, -0.5, -2, -Infinity, 0, -0, 1e300,
];

function literal(v) {
  return Object.is(v, -0) ? '-0' : String(v);
}

const store = new Function(
    'a', kValues.map((v, i) => `a[${i}] = ${literal(v)};`).join('\n'));

function bits(f64) {
  return Array.from(new Uint32Array(f64.buffer));
}

const expected = new Float64Array(kValues.length);
store(expected);

__native_PrepareFunctionForOptimization(store);
store(new Float64Array(kValues.length));
__native_OptimizeFunctionOnNextCall(store);
const actual = new Float64Array(kValues.length);
store(actual);
assertOptimized(store);
assertEquals(bits(expected), bits(actual));

function arith(x) {
  return (x + 1) * 0.5 - 2 / x - (x < 0 ? Infinity : -1);
}
const inputs = [3, -7.5, 1e-300];
const arithExpected = inputs.map(arith);
__native_PrepareFunctionForOptimization(arith);
inputs.forEach(arith);
__native_OptimizeFunctionOnNextCall(arith);
assertEquals(arithExpected, inputs.map(arith));
assertOptimized(arith);
