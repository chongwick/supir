function test1() {
  var a = Array(8);
  assertTrue(__native_HasSmiOrObjectElements(a));
  assertTrue(__native_HasHoleyElements(a));
}

function test2() {
  var a = Array();
  assertTrue(__native_HasSmiOrObjectElements(a));
  assertFalse(__native_HasHoleyElements(a));
}

function test3() {
  var a = Array(1,2,3,4,5,6,7);
  assertTrue(__native_HasSmiOrObjectElements(a));
  assertFalse(__native_HasHoleyElements(a));
}

function test4() {
  var a = [1, 2, 3, 4];
  assertTrue(__native_HasSmiElements(a));
  assertFalse(__native_HasHoleyElements(a));
  var b = [1, 2,, 4];
  assertTrue(__native_HasSmiElements(b));
  assertTrue(__native_HasHoleyElements(b));
}

function test5() {
  var a = [1, 2, 3, 4.5];
  assertTrue(__native_HasDoubleElements(a));
  assertFalse(__native_HasHoleyElements(a));
  var b = [1,, 3.5, 4];
  assertTrue(__native_HasDoubleElements(b));
  assertTrue(__native_HasHoleyElements(b));
  var c = [1, 3.5,, 4];
  assertTrue(__native_HasDoubleElements(c));
  assertTrue(__native_HasHoleyElements(c));
}

function test6() {
  var x = new Object();
  var a = [1, 2, 3.5, x];
  assertTrue(__native_HasObjectElements(a));
  assertFalse(__native_HasHoleyElements(a));
  assertEquals(1, a[0]);
  assertEquals(2, a[1]);
  assertEquals(3.5, a[2]);
  assertEquals(x, a[3]);
  var b = [1,, 3.5, x];
  assertTrue(__native_HasObjectElements(b));
  assertTrue(__native_HasHoleyElements(b));
  assertEquals(1, b[0]);
  assertEquals(undefined, b[1]);
  assertEquals(3.5, b[2]);
  assertEquals(x, b[3]);
  var c = [1, 3.5, x,,];
  assertTrue(__native_HasObjectElements(c));
  assertTrue(__native_HasHoleyElements(c));
  assertEquals(1, c[0]);
  assertEquals(3.5, c[1]);
  assertEquals(x, c[2]);
  assertEquals(undefined, c[3]);
}

function test_with_optimization(f) {
  __native_PrepareFunctionForOptimization(f);
  for (i = 0; i < 3; ++i) f();
  // Cause the inlined Array() constructor to fall back to the runtime impl.
  __native_SimulateNewspaceFull();
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
  __native_SimulateNewspaceFull();  // Make sure GC happens.
  f();
}

test_with_optimization(test1);
test_with_optimization(test2);
test_with_optimization(test3);
test_with_optimization(test4);
test_with_optimization(test5);
test_with_optimization(test6);
