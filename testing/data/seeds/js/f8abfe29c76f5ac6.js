(function Module(stdlib, foreign, heap) {
  "use asm";
  // This is not valid asm.js, but should nevertheless work.
  var MEM = new Uint8ClampedArray(heap);
  function foo(  )  { MEM[0] ^=  1; }
  return {foo: foo};
})(this, {}, new ArrayBuffer(  ) ).foo();
