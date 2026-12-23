__native_NeverOptimizeFunction(test);
function test() {

  const iteration_count = 1;

  function transition1(a, i, v) {
    a[i] = v;
  }

  //
  // Test PACKED SMI -> PACKED DOUBLE
  //

  __native_PrepareFunctionForOptimization(transition1);
  const a1 = [0, 1, 2, 3, 4];
  transition1(a1, 0, 2.5);
  const a2 = [0, 1, 2, 3, 4];
  transition1(a2, 0, 2.5);
  assertFalse(__native_HasHoleyElements(a2));
  __native_OptimizeFunctionOnNextCall(transition1);

  const a3 = [0, 1, 2, 3, 4];
  assertTrue(__native_HasSmiElements(a3));
  transition1(a3, 0, 2.5);
  assertFalse(__native_HasHoleyElements(a3));
  assertEquals(4, a3[4]);
  assertEquals(2.5, a3[0]);

  // Test handling of hole.
  const a4 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  a4.length = 7;
  assertTrue(__native_HasSmiElements(a4));
  transition1(a4, 0, 2.5);
  assertFalse(__native_HasHoleyElements(a4));
  assertEquals(2.5, a4[0]);
  assertEquals(undefined, a4[8]);

  // Large array should deopt to runtimea
  for (j = 0; j < iteration_count; ++j) {
    const a5 = new Array();
    for (i = 0; i < 0x40000; ++i) {
      a5[i] = 0;
    }
    assertTrue(__native_HasSmiElements(a5) || __native_HasDoubleElements(a5));
    transition1(a5, 0, 2.5);
    assertEquals(2.5, a5[0]);
  }

  //
  // Test HOLEY SMI -> HOLEY DOUBLE
  //

  function transition2(a, i, v) {
    a[i] = v;
  }

  __native_PrepareFunctionForOptimization(transition2);
  const b1 = [0, 1, 2, , 4];
  transition2(b1, 0, 2.5);
  const b2 = [0, 1, 2, , 4];
  transition2(b2, 0, 2.5);
  assertTrue(__native_HasHoleyElements(b2));
  __native_OptimizeFunctionOnNextCall(transition2);

  const b3 = [0, 1, 2, , 4];
  assertTrue(__native_HasSmiElements(b3));
  assertTrue(__native_HasHoleyElements(b3));
  transition2(b3, 0, 2.5);
  assertTrue(__native_HasHoleyElements(b3));
  assertEquals(4, b3[4]);
  assertEquals(2.5, b3[0]);

  // Large array should deopt to runtime
  for (j = 0; j < iteration_count; ++j) {
    const b4 = [0, ,0];
    for (i = 3; i < 0x40000; ++i) {
      b4[i] = 0;
    }
    assertTrue(__native_HasSmiElements(b4));
    transition2(b4, 0, 2.5);
    assertEquals(2.5, b4[0]);
  }

  //
  // Test PACKED DOUBLE -> PACKED OBJECT
  //

  function transition3(a, i, v) {
    a[i] = v;
  }

  __native_PrepareFunctionForOptimization(transition3);
  const c1 = [0, 1, 2, 3.5, 4];
  transition3(c1, 0, new Object());
  const c2 = [0, 1, 2, 3.5, 4];
  transition3(c2, 0, new Object());
  assertTrue(__native_HasObjectElements(c2));
  assertTrue(!__native_HasHoleyElements(c2));
  __native_OptimizeFunctionOnNextCall(transition3);

  const c3 = [0, 1, 2, 3.5, 4];
  assertTrue(__native_HasDoubleElements(c3));
  assertTrue(!__native_HasHoleyElements(c3));
  transition3(c3, 0, new Array());
  assertTrue(!__native_HasHoleyElements(c3));
  assertTrue(__native_HasObjectElements(c3));
  assertEquals(4, c3[4]);
  assertEquals(0, c3[0].length);

  // Large array under the deopt threshold should be able to trigger GC without
  // causing crashes.
  for (j = 0; j < iteration_count; ++j) {
    const c4 = [0, 2.5, 0];
    for (i = 3; i < 0xa000; ++i) {
      c4[i] = 0;
    }
    assertTrue(__native_HasDoubleElements(c4));
    assertTrue(!__native_HasHoleyElements(c4));
    transition3(c4, 0, new Array(5));
    assertTrue(!__native_HasHoleyElements(c4));
    assertTrue(__native_HasObjectElements(c4));
    assertEquals(5, c4[0].length);
  }

  // Large array should deopt to runtime
  for (j = 0; j < iteration_count; ++j) {
    const c5 = [0, 2.5, 0];
    for (i = 3; i < 0x40000; ++i) {
      c5[i] = 0;
    }
    assertTrue(__native_HasDoubleElements(c5));
    assertTrue(!__native_HasHoleyElements(c5));
    transition3(c5, 0, new Array(5));
    assertTrue(!__native_HasHoleyElements(c5));
    assertTrue(__native_HasObjectElements(c5));
    assertEquals(5, c5[0].length);
  }

  //
  // Test HOLEY DOUBLE -> HOLEY OBJECT
  //

  function transition4(a, i, v) {
      a[i] = v;
  }

  __native_PrepareFunctionForOptimization(transition4);
  const d1 = [0, 1, , 3.5, 4];
  transition4(d1, 0, new Object());
  const d2 = [0, 1, , 3.5, 4];
  transition4(d2, 0, new Object());
  assertTrue(__native_HasObjectElements(d2));
  assertTrue(__native_HasHoleyElements(d2));
  __native_OptimizeFunctionOnNextCall(transition4);

  const d3 = [0, 1, , 3.5, 4];
  assertTrue(__native_HasDoubleElements(d3));
  assertTrue(__native_HasHoleyElements(d3));
  transition4(d3, 0, new Array());
  assertTrue(__native_HasHoleyElements(d3));
  assertTrue(__native_HasObjectElements(d3));
  assertEquals(4, d3[4]);
  assertEquals(0, d3[0].length);

  // Large array under the deopt threshold should be able to trigger GC without
  // causing crashes.
  for (j = 0; j < iteration_count; ++j) {
    const d4 = [, 2.5, ,];
    for (i = 3; i < 0xa000; ++i) {
      d4[i] = 0;
    }
    assertTrue(__native_HasDoubleElements(d4));
    assertTrue(__native_HasHoleyElements(d4));
    transition4(d4, 0, new Array(5));
    assertTrue(__native_HasHoleyElements(d4));
    assertTrue(__native_HasObjectElements(d4));
    assertEquals(5, d4[0].length);
    assertEquals(undefined, d4[2]);
  }

  // Large array should deopt to runtime
  for (j = 0; j < iteration_count; ++j) {
    const d5 = [, 2.5, ,];
    for (i = 3; i < 0x40000; ++i) {
      d5[i] = 0;
    }
    assertTrue(__native_HasDoubleElements(d5));
    assertTrue(__native_HasHoleyElements(d5));
    transition4(d5, 0, new Array(5));
    assertTrue(__native_HasHoleyElements(d5));
    assertTrue(__native_HasObjectElements(d5));
    assertEquals(5, d5[0].length);
    assertEquals(undefined, d5[2]);
  }

}
test();
