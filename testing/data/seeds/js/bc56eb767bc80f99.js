function int32Values() {
  return [
    __native_TurboshaftInt32Constant(0),
    __native_TurboshaftInt32Constant(42),
    __native_TurboshaftInt32Constant(-7),
    __native_TurboshaftInt32Constant(0x7fffffff),
    __native_TurboshaftInt32Constant(-0x80000000),
  ];
}

__native_PrepareFunctionForOptimization(int32Values);
assertEquals([0, 42, -7, 0x7fffffff, -0x80000000], int32Values());
__native_OptimizeFunctionOnNextCall(int32Values);
assertEquals([0, 42, -7, 0x7fffffff, -0x80000000], int32Values());
assertOptimized(int32Values);

function float64Values() {
  return [
    __native_TurboshaftFloat64Constant(0),
    __native_TurboshaftFloat64Constant(-0),
    __native_TurboshaftFloat64Constant(1.5),
    __native_TurboshaftFloat64Constant(-2.25),
    __native_TurboshaftFloat64Constant(0x7fffffff),
    __native_TurboshaftFloat64Constant(-0x80000000),
    __native_TurboshaftFloat64Constant(1e20),
    __native_TurboshaftFloat64Constant(NaN),
    __native_TurboshaftFloat64Constant(Infinity),
    __native_TurboshaftFloat64Constant(-Infinity),
  ];
}

function checkFloat64Values(arr) {
  assertEquals(10, arr.length);
  assertTrue(Object.is(0, arr[0]));
  assertTrue(Object.is(-0, arr[1]));
  assertEquals(1.5, arr[2]);
  assertEquals(-2.25, arr[3]);
  assertEquals(0x7fffffff, arr[4]);
  assertEquals(-0x80000000, arr[5]);
  assertEquals(1e20, arr[6]);
  assertTrue(Number.isNaN(arr[7]));
  assertEquals(Infinity, arr[8]);
  assertEquals(-Infinity, arr[9]);
}

__native_PrepareFunctionForOptimization(float64Values);
checkFloat64Values(float64Values());
__native_OptimizeFunctionOnNextCall(float64Values);
checkFloat64Values(float64Values());
assertOptimized(float64Values);

function staticAsserts() {
  __native_TurbofanStaticAssert(__native_TurboshaftInt32Constant(42) === 42);
  __native_TurbofanStaticAssert(
      __native_TurboshaftInt32Constant(4) === __native_TurboshaftInt32Constant(4));
  __native_TurbofanStaticAssert(
      __native_TurboshaftInt32Constant(1) + __native_TurboshaftInt32Constant(2) === 3);
  __native_TurbofanStaticAssert(
      __native_TurboshaftInt32Constant(0x7fffffff) === 0x7fffffff);
  __native_TurbofanStaticAssert(
      __native_TurboshaftInt32Constant(-0x80000000) === -0x80000000);
  __native_TurbofanStaticAssert(__native_TurboshaftFloat64Constant(1.5) === 1.5);
  __native_TurbofanStaticAssert(
      __native_TurboshaftFloat64Constant(42) + __native_TurboshaftFloat64Constant(1.5) === 43.5);
  __native_TurbofanStaticAssert(
      __native_TurboshaftFloat64Constant(NaN) !== __native_TurboshaftFloat64Constant(NaN));
}

__native_PrepareFunctionForOptimization(staticAsserts);
staticAsserts();
__native_OptimizeFunctionOnNextCall(staticAsserts);
staticAsserts();
assertOptimized(staticAsserts);

function loopWithInt32Constants() {
  let sum = __native_TurboshaftInt32Constant(0);
  for (let i = __native_TurboshaftInt32Constant(0); i < __native_TurboshaftInt32Constant(4);
       i += __native_TurboshaftInt32Constant(1)) {
    sum += i;
  }
  return sum;
}

__native_PrepareFunctionForOptimization(loopWithInt32Constants);
assertEquals(6, loopWithInt32Constants());
__native_OptimizeFunctionOnNextCall(loopWithInt32Constants);
assertEquals(6, loopWithInt32Constants());
assertOptimized(loopWithInt32Constants);

function nonConstantFallback(i, f) {
  return [__native_TurboshaftInt32Constant(i), __native_TurboshaftFloat64Constant(f)];
}

__native_PrepareFunctionForOptimization(nonConstantFallback);
assertEquals([5, 1.5], nonConstantFallback(5, 1.5));
assertEquals([0x7fffffff, -0], nonConstantFallback(0x7fffffff, -0));
assertTrue(Object.is(-0, nonConstantFallback(5, -0)[1]));
__native_OptimizeFunctionOnNextCall(nonConstantFallback);
assertEquals([5, 1.5], nonConstantFallback(5, 1.5));
assertTrue(Object.is(-0, nonConstantFallback(5, -0)[1]));
assertTrue(Number.isNaN(nonConstantFallback(5, NaN)[1]));
assertOptimized(nonConstantFallback);

function aliveAcrossDeopt(deopt) {
  let a = __native_TurboshaftInt32Constant(0x7fffffff);
  let b = __native_TurboshaftFloat64Constant(1.5);
  if (deopt) {
    __native_DeoptimizeNow();
  }
  return [a, b];
}

__native_PrepareFunctionForOptimization(aliveAcrossDeopt);
assertEquals([0x7fffffff, 1.5], aliveAcrossDeopt(false));
__native_OptimizeFunctionOnNextCall(aliveAcrossDeopt);
assertEquals([0x7fffffff, 1.5], aliveAcrossDeopt(false));
assertOptimized(aliveAcrossDeopt);
assertEquals([0x7fffffff, 1.5], aliveAcrossDeopt(true));
assertUnoptimized(aliveAcrossDeopt);
