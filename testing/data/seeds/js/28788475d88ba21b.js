const SIZE = 1024 * 1024;
const ab = new ArrayBuffer(SIZE);
const ta = new Uint32Array(ab);
ta.foo = 1;
const ab_detached = new ArrayBuffer();
const ta_detached = new Uint32Array(ab_detached);
ta_detached.foo = 1;
__native_ArrayBufferDetach(ab_detached);

function opt(ta_param, idx, val) {
  ta_param[idx] = val;
}
__native_PrepareFunctionForOptimization(opt);
opt(ta_detached, 0);

function test(idx) {
  opt(ta, idx);
}
__native_PrepareFunctionForOptimization(test);
test(0x1234);
__native_OptimizeFunctionOnNextCall(test);
test(0x1234);
__native_ArrayBufferDetach(ab);
test(0);
