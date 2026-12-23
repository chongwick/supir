function mod() {
  function f0() {
    for (var i = 0; i < 3; i = i + 1 | 0) {
      __native_OptimizeOsr();
      __native_PrepareFunctionForOptimization(f0);
    }
    return {blah: i};
  }
  __native_PrepareFunctionForOptimization(f0);

  function f1(a) {
    for (var i = 0; i < 3; i = i + 1 | 0) {
      __native_OptimizeOsr();
      __native_PrepareFunctionForOptimization(f1);
    }
    return {blah: i};
  }
  __native_PrepareFunctionForOptimization(f1);

  function f2(a,b) {
    for (var i = 0; i < 3; i = i + 1 | 0) {
      __native_OptimizeOsr();
      __native_PrepareFunctionForOptimization(f2);
    }
    return {blah: i};
  }
  __native_PrepareFunctionForOptimization(f2);

  function f3(a,b,c) {
    for (var i = 0; i < 3; i = i + 1 | 0) {
      __native_OptimizeOsr();
      __native_PrepareFunctionForOptimization(f3);
    }
    return {blah: i};
  }
  __native_PrepareFunctionForOptimization(f3);

  function f4(a,b,c,d) {
    for (var i = 0; i < 3; i = i + 1 | 0) {
      __native_OptimizeOsr();
      __native_PrepareFunctionForOptimization(f4);
    }
    return {blah: i};
  }
  __native_PrepareFunctionForOptimization(f4);

  function bar() {
    assertEquals(3, f0().blah);
    assertEquals(3, f1().blah);
    assertEquals(3, f2().blah);
    assertEquals(3, f3().blah);
    assertEquals(3, f4().blah);
  }
  bar();
}


mod();
mod();
mod();
