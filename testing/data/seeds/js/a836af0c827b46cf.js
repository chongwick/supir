function nop() {}
__native_NeverOptimizeFunction(nop);

function foo() {
  const obj = { x: 1, y: 3 };
  for (let i = 0; i < 2; i++) {
    let saved = obj.x;
    for (let j = 0; j < 2; j++) {
      // Prevent Maglev KNA from folding `obj.x` before escape analysis.
      nop();
      obj.y = obj.x;
      obj.x = saved;
    }
    obj.x = 2;
  }
  __native_AssertEscapeAnalysisElided(obj);
  return obj.x + obj.y;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(4, foo());
assertEquals(4, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(4, foo());
assertOptimized(foo);
