function testAbs() {
  function cst() { return -1.5; }
  function f() { return Math.abs(cst()); }
  __native_PrepareFunctionForOptimization(cst);
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(1.5, f());
}
testAbs();

function testSqrt() {
  function cst() { return 2.25; }
  function f() { return Math.sqrt(cst()); }
  __native_PrepareFunctionForOptimization(cst);
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(1.5, f());
}
testSqrt();

function testFloor() {
  function cst() { return 3.7; }
  function f() { return Math.floor(cst()); }
  __native_PrepareFunctionForOptimization(cst);
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(3.0, f());
}
testFloor();

function testCeil() {
  function cst() { return 3.2; }
  function f() { return Math.ceil(cst()); }
  __native_PrepareFunctionForOptimization(cst);
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(4.0, f());
}
testCeil();

function testCompare() {
  function cst() { return 5.5; }
  function f() { return 3.0 < cst(); }
  __native_PrepareFunctionForOptimization(cst);
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  assertTrue(f());
}
testCompare();
