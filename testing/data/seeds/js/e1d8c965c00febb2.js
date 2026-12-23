const gsab = new SharedArrayBuffer(4, {maxByteLength: 8});
const gsab_ta = new Uint16Array(gsab);
const sab = new SharedArrayBuffer(4);
function foo(ta) {
    ta[1] = 0;
}
__native_PrepareFunctionForOptimization(foo);
function test() {
  const normal_ta = new Uint32Array(sab);
  foo(normal_ta);
  foo(gsab_ta);
}
__native_PrepareFunctionForOptimization(test);
test();
__native_OptimizeFunctionOnNextCall(test);
test();
