function storeConstantIndex(o, ...r) {
  r[0] = 42;
  o.x;
  return r[0];
}

__native_PrepareFunctionForOptimization(storeConstantIndex);
assertEquals(42, storeConstantIndex({x: 1}, 1, 2, 3));
assertEquals(42, storeConstantIndex({x: 1}, 1, 2, 3));
__native_OptimizeFunctionOnNextCall(storeConstantIndex);
assertEquals(42, storeConstantIndex({x: 1}, 1, 2, 3));
assertEquals(42, storeConstantIndex({y: 1, x: 2}, 1, 2, 3));

// 2. Dynamic-index store to rest array followed by eager deopt.
function storeDynamicIndex(o, i, ...r) {
  r[i] = 42;
  o.x;
  return r[i];
}

__native_PrepareFunctionForOptimization(storeDynamicIndex);
assertEquals(42, storeDynamicIndex({x: 1}, 1, 10, 20, 30));
assertEquals(42, storeDynamicIndex({x: 1}, 1, 10, 20, 30));
__native_OptimizeFunctionOnNextCall(storeDynamicIndex);
assertEquals(42, storeDynamicIndex({x: 1}, 1, 10, 20, 30));
assertEquals(42, storeDynamicIndex({y: 1, x: 2}, 1, 10, 20, 30));

// 3. Store via inlined callee followed by eager deopt.
function mutateFirst(a) {
  a[0] = 42;
}
function storeViaInlinedCallee(o, ...r) {
  mutateFirst(r);
  o.x;
  return r[0];
}

__native_PrepareFunctionForOptimization(mutateFirst);
__native_PrepareFunctionForOptimization(storeViaInlinedCallee);
assertEquals(42, storeViaInlinedCallee({x: 1}, 1, 2, 3));
assertEquals(42, storeViaInlinedCallee({x: 1}, 1, 2, 3));
__native_OptimizeFunctionOnNextCall(storeViaInlinedCallee);
assertEquals(42, storeViaInlinedCallee({x: 1}, 1, 2, 3));
assertEquals(42, storeViaInlinedCallee({y: 1, x: 2}, 1, 2, 3));

// 4. Store inside an unpeeled loop body after an earlier loop deopt point.
function storeAfterDeoptInLoop(n, o1, o2, ...r) {
  for (let i = 0; i < n; i++) {
    const o = i === 2 ? o2 : o1;
    o.x;
    if (i === 1) r[0] = 42;
  }
  return r[0];
}

__native_PrepareFunctionForOptimization(storeAfterDeoptInLoop);
assertEquals(42, storeAfterDeoptInLoop(3, {x: 1}, {x: 2}, 1, 2, 3));
assertEquals(42, storeAfterDeoptInLoop(3, {x: 1}, {x: 2}, 1, 2, 3));
__native_OptimizeFunctionOnNextCall(storeAfterDeoptInLoop);
assertEquals(42, storeAfterDeoptInLoop(3, {x: 1}, {x: 2}, 1, 2, 3));
assertEquals(42, storeAfterDeoptInLoop(3, {x: 1}, {y: 1, x: 2}, 1, 2, 3));

// 5. Store to rest array followed by lazy deopt.
function maybeLazyDeopt(deopt) {
  if (deopt) __native_DeoptimizeFunction(storeBeforeLazyDeopt);
}
__native_NeverOptimizeFunction(maybeLazyDeopt);

function storeBeforeLazyDeopt(deopt, ...r) {
  r[0] = 42;
  maybeLazyDeopt(deopt);
  return r[0];
}

__native_PrepareFunctionForOptimization(storeBeforeLazyDeopt);
assertEquals(42, storeBeforeLazyDeopt(false, 1, 2, 3));
assertEquals(42, storeBeforeLazyDeopt(false, 1, 2, 3));
__native_OptimizeFunctionOnNextCall(storeBeforeLazyDeopt);
assertEquals(42, storeBeforeLazyDeopt(false, 1, 2, 3));
assertEquals(42, storeBeforeLazyDeopt(true, 1, 2, 3));

// 6. Store of a fresh candidate object (write barrier) followed by eager deopt.
function storeObject(o, ...r) {
  r[0] = {v: 42};
  o.x;
  return r[0].v;
}

__native_PrepareFunctionForOptimization(storeObject);
assertEquals(42, storeObject({x: 1}, 1, 2));
assertEquals(42, storeObject({x: 1}, 1, 2));
__native_OptimizeFunctionOnNextCall(storeObject);
assertEquals(42, storeObject({x: 1}, 1, 2));
assertEquals(42, storeObject({y: 1, x: 2}, 1, 2));

// 7. Store to strict unmapped arguments object followed by eager deopt.
function storeStrictArguments(o) {
  "use strict";
  arguments[1] = 42;
  o.x;
  return arguments[1];
}

__native_PrepareFunctionForOptimization(storeStrictArguments);
assertEquals(42, storeStrictArguments({x: 1}, 10, 20));
assertEquals(42, storeStrictArguments({x: 1}, 10, 20));
__native_OptimizeFunctionOnNextCall(storeStrictArguments);
assertEquals(42, storeStrictArguments({x: 1}, 10, 20));
assertEquals(42, storeStrictArguments({y: 1, x: 2}, 10, 20));

// 8. Read-only rest array is still elided by escape analysis.
function readOnlyRest(i, ...r) {
  __native_AssertEscapeAnalysisElided(r);
  return r[0] + r[i] + r.length;
}

__native_PrepareFunctionForOptimization(readOnlyRest);
assertEquals(32, readOnlyRest(1, 10, 20));
assertEquals(32, readOnlyRest(1, 10, 20));
__native_OptimizeFunctionOnNextCall(readOnlyRest);
assertEquals(32, readOnlyRest(1, 10, 20));
