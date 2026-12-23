function bar(a) {
  return Object.defineProperty(a, 'x', {get() { return 1; }});
}

function foo() {
  return {};
}

__native_NeverOptimizeFunction(bar);
__native_PrepareFunctionForOptimization(foo);
const o = foo();  // Keep a reference so the GC doesn't kill the map.
__native_SimulateNewspaceFull();
bar(o);
const a = bar(foo());
__native_SimulateNewspaceFull();
__native_OptimizeFunctionOnNextCall(foo);
const b = bar(foo());

assertTrue(__native_HaveSameMap(a, b));
