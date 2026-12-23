{
  async function foo() {}
  assertEquals('function', typeof foo);
}
assertEquals('undefined', typeof foo);

// No hoisting within a function scope
(function() {
  { async function bar() {} }
  assertEquals('undefined', typeof bar);
})();

// Lexical shadowing allowed, no hoisting
(function() {
  var y;
  async function x() { y = 1; }
  { async function x() { y = 2; } }
  x();
  assertEquals(1, y);
})();
