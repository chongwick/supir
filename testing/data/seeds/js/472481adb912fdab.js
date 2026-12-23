(function Module(stdlib, foreign, heap) {
  "use asm";
  // This is not valid asm.js, but should nevertheless work.
  var MEM = new Uint8ClampedArray(heap);
  function foo(i) { MEM[0] = 1; }
  return {foo: foo};
})(this, {}, new ArrayBuffer(64 * 1024)).foo();
