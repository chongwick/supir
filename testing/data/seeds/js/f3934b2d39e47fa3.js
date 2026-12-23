var s = __native_CreatePrivateSymbol('x');

(function TestSmi() {
  function f(o, p) {
    o[p] = 153;
  }
  (1).__proto__[s] = 42;
  __native_PrepareFunctionForOptimization(f);
  assertEquals(f(42, s), undefined);
}());

(function TestString() {
  function f(o, p) {
    o[p] = 153;
  }
  ('xyz').__proto__[s] = 42;
  __native_PrepareFunctionForOptimization(f);
  assertEquals(f('abc', s), undefined);
}());

(function TestSymbol() {
  function f(o, p) {
    o[p] = 153;
  }
  Symbol('xyz').__proto__[s] = 42;
  __native_PrepareFunctionForOptimization(f);
  assertEquals(f(Symbol('abc'), s), undefined);
}());
