function opt() {
  const buffer = new ArrayBuffer(64);
  const view = new DataView(buffer);
  let i = 1n;
  i += 1n;
  view.setUint8(i);
}

__native_PrepareFunctionForOptimization(opt);
assertThrows(opt, TypeError);
__native_OptimizeFunctionOnNextCall(opt);
assertThrows(opt, TypeError);
