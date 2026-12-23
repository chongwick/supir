(() => {
  let ab = new ArrayBuffer();
  let ta = new Int32Array(ab);
  ta[undefined] = undefined;
  __native_ArrayBufferDetach(ab);
  let ta2 = new Int32Array();
  ta2[undefined] = undefined;
  Object.defineProperty(ta2, undefined, {value: {}});
})();

// Update detached map
(function () {
  let ab = new ArrayBuffer();
  let ta = new Int32Array(ab);
  __native_ArrayBufferDetach(ab);
  ta.__proto__ = {};
})();
