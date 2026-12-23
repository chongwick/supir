const elems = [-null, undefined, true];

function foo(x) { return [x]; }

for (const e of elems) {
  const result = foo(e);
  assertEquals(e, result[0]);
  __native_PrepareFunctionForOptimization(foo);
  __native_OptimizeMaglevOnNextCall(foo);
}
