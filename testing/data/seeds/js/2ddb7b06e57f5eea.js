(function testPackedDoublesIncludes() {
  arr = [1.5, 2.5];
  arr.length = 0;
  function f() {
    return arr.includes(1);
  };
  __native_PrepareFunctionForOptimization(f);
  assertEquals(f(), false);
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(f(), false);
})();

(function testHoleyDoublesIncludes() {
  arr = [1.1];
  arr[3]= 1.5;
  arr.length = 0;
  function f() {
    return arr.includes(1);
  };
  __native_PrepareFunctionForOptimization(f);
  assertEquals(f(), false);
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(f(), false);
})();

(function testPackedDoublesIndexOf() {
  arr = [1.5, 2.5];
  arr.length = 0;
  function f() {
    return arr.indexOf(1);
  };
  __native_PrepareFunctionForOptimization(f);
  assertEquals(f(), -1);
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(f(), -1);
})();

(function testHoleyDoublesIndexOf() {
  arr = [1.1];
  arr[3]= 1.5;
  arr.length = 0;
  function f() {
    return arr.indexOf(1);
  };
  __native_PrepareFunctionForOptimization(f);
  assertEquals(f(), -1);
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(f(), -1);
})();
