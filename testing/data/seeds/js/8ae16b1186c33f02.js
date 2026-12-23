(function TestComputedStringFieldFunctionName() {
  const k = 'myProp';
  class C {
    [k] = () => {};
  }

  __native_PrepareFunctionForOptimization(C);
  for (let i = 0; i < 20; i++) {
    assertEquals('myProp', (new C()).myProp.name);
  }
  __native_OptimizeFunctionOnNextCall(C);
  assertEquals('myProp', (new C()).myProp.name);
})();

(function TestComputedSymbolFieldFunctionName() {
  const sym = Symbol('symDesc');
  const emptySym = Symbol();
  class C {
    [sym] = function() {};
    [emptySym] = () => {};
  }

  __native_PrepareFunctionForOptimization(C);
  for (let i = 0; i < 20; i++) {
    const c = new C();
    assertEquals('[symDesc]', c[sym].name);
    assertEquals('', c[emptySym].name);
  }
  __native_OptimizeFunctionOnNextCall(C);
  const c = new C();
  assertEquals('[symDesc]', c[sym].name);
  assertEquals('', c[emptySym].name);
})();

(function TestComputedElementFieldFunctionName() {
  const idx = 0;
  class C {
    [idx] = () => {};
  }

  __native_PrepareFunctionForOptimization(C);
  for (let i = 0; i < 20; i++) {
    assertEquals('0', (new C())[0].name);
  }
  __native_OptimizeFunctionOnNextCall(C);
  assertEquals('0', (new C())[0].name);
})();

(function TestComputedFieldNamedFunctionPreserved() {
  const k = 'myProp';
  class C {
    [k] = function explicitName() {};
  }

  __native_PrepareFunctionForOptimization(C);
  for (let i = 0; i < 20; i++) {
    assertEquals('explicitName', (new C()).myProp.name);
  }
  __native_OptimizeFunctionOnNextCall(C);
  assertEquals('explicitName', (new C()).myProp.name);
})();
