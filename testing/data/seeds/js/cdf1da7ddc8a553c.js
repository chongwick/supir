const scriptConst = 42;

function createClosure() {
  return function foo() {
    __native_TurbofanStaticAssert(scriptConst == 42);
    return scriptConst;
  };
}

// Create the closure twice to avoid function context specialization.
const f1 = createClosure();
const f2 = createClosure();

__native_PrepareFunctionForOptimization(f1);
assertEquals(42, f1());
__native_OptimizeFunctionOnNextCall(f1);
assertEquals(42, f1());
assertOptimized(f1);

__native_PrepareFunctionForOptimization(f2);
assertEquals(42, f2());
__native_OptimizeFunctionOnNextCall(f2);
assertEquals(42, f2());
assertOptimized(f2);

function createClosure2() {
  return function bar() {
    __native_TurbofanStaticAssert(scriptConst == 42);
    return scriptConst;
  };
}

// Create and optimize the first closure (with function context specialization),
// then create and optimize a second closure (transitioning from
// one_closure_cell to many_closures_cell and recompiling without function
// context specialization).
const g1 = createClosure2();
__native_PrepareFunctionForOptimization(g1);
assertEquals(42, g1());
__native_OptimizeFunctionOnNextCall(g1);
assertEquals(42, g1());
assertOptimized(g1);

const g2 = createClosure2();
__native_PrepareFunctionForOptimization(g2);
assertEquals(42, g2());
__native_OptimizeFunctionOnNextCall(g2);
assertEquals(42, g2());
assertOptimized(g2);
assertEquals(42, g1());
assertOptimized(g1);
