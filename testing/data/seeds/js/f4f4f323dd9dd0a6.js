function symbol_eq(x, y) { return x === y; }

const a = Symbol("a");
const b = Symbol("b");

__native_PrepareFunctionForOptimization(symbol_eq);
assertFalse(symbol_eq(a, b));
assertTrue(symbol_eq(a, a));
__native_OptimizeFunctionOnNextCall(symbol_eq);
assertFalse(symbol_eq(a, b));
assertTrue(symbol_eq(a, a));
assertOptimized(symbol_eq);

assertFalse(symbol_eq(a, "a"));
assertOptimized(symbol_eq);

assertTrue(symbol_eq("a", "a"));
assertUnoptimized(symbol_eq);
