(function TestArray() {
  function doCall(a, method, ...args) { a[method](); }
  function callOnArray(a) { doCall(a, 'with'); a.keys(); }

  __native_PrepareFunctionForOptimization(callOnArray);
  callOnArray([1]);
  doCall({}, 'valueOf', "foo");
  __native_OptimizeFunctionOnNextCall(callOnArray);
  callOnArray([{},]);
})();

(function TestTypedArray() {
  function doCall(a, method, ...args) { a[method](); }
  function callOnArray(a) { doCall(a, 'with'); a.keys(); }

  __native_PrepareFunctionForOptimization(callOnArray);
  callOnArray(new Uint8Array(32));
  doCall({}, 'valueOf', "foo");
  __native_OptimizeFunctionOnNextCall(callOnArray);
  callOnArray(new Float64Array(8));
})();
