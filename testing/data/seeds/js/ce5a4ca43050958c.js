var asm = (function() {
  "use asm";
  var max = Math.max;
  return function f() { return max(0, -17); };
})();

assertEquals(0, asm());
