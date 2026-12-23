{
  function* foo() {}
  assertEquals('function', typeof foo);
}
assertEquals('undefined', typeof foo);

// No hoisting within a function scope
(function() {
  { function* bar() {} }
  assertEquals('undefined', typeof bar);
})();

// Lexical shadowing allowed, no hoisting
(function() {
  function* x() { yield 1; }
  { function* x() { yield 2 } }
  assertEquals(1, x().next().value);
})();
