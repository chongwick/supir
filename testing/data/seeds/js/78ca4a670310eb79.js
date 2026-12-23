const gsab = new SharedArrayBuffer(4, {"maxByteLength": 8});
const ta_gsab = new Uint16Array(gsab);
function f0(ta) {
  ta[ta.length - 1] = 17;
  Object.defineProperty(ta, 'a', {
    set: function (value) {
      ta[0] = 0;
    }
  });
}
function f1() {
  const ta_normal = new Uint32Array();
  f0(ta_normal);
  f0(ta_gsab);
}
__native_PrepareFunctionForOptimization(f1);
__native_PrepareFunctionForOptimization(f0);
f1();
__native_OptimizeFunctionOnNextCall(f1);

try {
  f1();
} catch {}
