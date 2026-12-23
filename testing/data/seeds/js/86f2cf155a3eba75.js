let a;
function write(i) {
  a = 42 + i - i;
}
__native_PrepareFunctionForOptimization(write);
write(0x7fff0000);
__native_OptimizeFunctionOnNextCall(write);
write(0x7fff0000);

// Force an OSR read (non-function-context-specialization)
// of the value.
__native_NeverOptimizeFunction(assertEquals);
for (let i = 0; i < 5000; i++) {
  assertEquals(42, a);
}
