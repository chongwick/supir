const ab = new ArrayBuffer(100, {maxByteLength: 200});
var dv = new DataView(ab, 0, 8); // "var" is important

function foo() {
  return dv.getInt8(0);
}

__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();

ab.resize(0);

try {
 foo();
} catch {
}
