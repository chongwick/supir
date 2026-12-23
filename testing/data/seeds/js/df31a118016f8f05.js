var arr = new Uint32Array([0x80000000]);

// Immediate right operand.
function addImm(i) { return (arr[i] ^ -1) + 1; }

// Register right operand.
function addReg(i, d) { return (arr[i] ^ -1) + d; }

// Register right operand.
function subReg(i, d) { return (arr[i] ^ 1) - d; }

__native_PrepareFunctionForOptimization(addImm);
for (let k = 0; k < 200000; k++) {
  arr[0] = 0;
  addImm(0);
}
arr[0] = 0x80000000;
__native_OptimizeFunctionOnNextCall(addImm);
assertEquals(2147483648, addImm(0));
assertUnoptimized(addImm);

__native_PrepareFunctionForOptimization(addReg);
for (let k = 0; k < 200000; k++) {
  arr[0] = 0;
  addReg(0, 1);
}
arr[0] = 0x80000000;
__native_OptimizeFunctionOnNextCall(addReg);
assertEquals(2147483648, addReg(0, 1));
assertUnoptimized(addReg);

__native_PrepareFunctionForOptimization(subReg);
for (let k = 0; k < 200000; k++) {
  arr[0] = 0;
  subReg(0, 2);
}
arr[0] = 0x80000000;
__native_OptimizeFunctionOnNextCall(subReg);
assertEquals(-2147483649, subReg(0, 2));
assertUnoptimized(subReg);
