function broken(value) {
  return Math.floor(value / 65536);
}
function toUnsigned(i) {
  return i >>> 0;
}
function outer(i) {
  return broken(toUnsigned(i));
};
__native_PrepareFunctionForOptimization(outer);
for (var i = 0; i < 5; i++) outer(0);
broken(0x80000000);  // Spice things up with a sprinkling of type feedback.
__native_OptimizeFunctionOnNextCall(outer);
assertEquals(32768, outer(0x80000000));
