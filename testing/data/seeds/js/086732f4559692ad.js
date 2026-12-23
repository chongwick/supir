let v0 = 1;
function f0() {
  for (let v3 = 0; v3 < 25; v3++) {
    v0 = v3;
    [].forEach(v3);
    v0 = v3; // Dead code (above will throw).
  }
}
__native_PrepareFunctionForOptimization(f0);
try {
  f0();
} catch (e) {}
__native_OptimizeMaglevOnNextCall(f0);
try {
  f0();
} catch (e) {}
