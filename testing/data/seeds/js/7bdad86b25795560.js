var stdlib = this;
var buffer = new ArrayBuffer(64 * 1024);
var foreign = {}

var foo = (function Module(stdlib, foreign, heap) {
  "use asm";
  function foo(i) {
    var x = i ? (i&1) : true;
    if (x) return x;
    return false;
  }
  return {foo:foo};
})(stdlib, foreign, buffer).foo;

assertEquals(1, foo(1));
