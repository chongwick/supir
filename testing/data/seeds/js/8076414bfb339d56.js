(function TestSmiArray() {
  function f() {
    let arr = Array(48).fill(1, 0);
    arr[15] = -6;
    arr[16] = 153;
    arr[17] = -42;
    arr[18] = 0x3fffffff;
    arr[19] = -0x40000000;

    assertEquals(15, arr.indexOf(-6));
    assertEquals(16, arr.indexOf(153));
    assertEquals(17, arr.indexOf(-42));
    assertEquals(18, arr.indexOf(0x3fffffff));
    assertEquals(19, arr.indexOf(-0x40000000));

    assertTrue(arr.includes(-6));
    assertTrue(arr.includes(153));
    assertTrue(arr.includes(-42));
    assertTrue(arr.includes(0x3fffffff));
    assertTrue(arr.includes(-0x40000000));
  }
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
})();

(function TestObjectArray() {
  return;
  function f() {
    let arr = Array(48).fill(1, 0);
    arr[15] = -6;
    arr[16] = Object;
    arr[17] = 153;
    arr[18] = Array;
    arr[19] = null;

    assertEquals(15, arr.indexOf(-6));
    assertEquals(16, arr.indexOf(Object));
    assertEquals(17, arr.indexOf(153));
    assertEquals(18, arr.indexOf(Array));
    assertEquals(19, arr.indexOf(null));

    assertTrue(arr.includes(-6));
    assertTrue(arr.includes(Object));
    assertTrue(arr.includes(153));
    assertTrue(arr.includes(Array));
    assertTrue(arr.includes(null));
  }
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  f();
})();
