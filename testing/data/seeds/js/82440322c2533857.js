const scriptConst = 42;

// JS_BUNDLE_SCRIPT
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
