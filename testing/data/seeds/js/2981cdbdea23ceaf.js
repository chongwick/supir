function prepareUnoptimized(fn) {
  __native_EnsureFeedbackVectorForFunction(fn);
  __native_NeverOptimizeFunction(fn);
}

// Test empty array literal ElementsKind transitions via AllocationSiteCache.
(function TestEmptyArrayLiteralTransitions() {
  gc();
  function makeEmpty() {
    return [];
  }
  prepareUnoptimized(makeEmpty);

  let a0 = makeEmpty();
  assertTrue(__native_HasSmiElements(a0));

  let a1 = makeEmpty();
  a1[0] = 1.5;
  assertTrue(__native_HasDoubleElements(a1));

  let a2 = makeEmpty();
  assertTrue(__native_HasDoubleElements(a2));
  a2[0] = {};
  assertTrue(__native_HasObjectElements(a2));

  let a3 = makeEmpty();
  assertTrue(__native_HasObjectElements(a3));
  a3[10] = 1;
  assertTrue(__native_HasHoleyElements(a3));

  let a4 = makeEmpty();
  assertTrue(__native_HasHoleyElements(a4));
})();

// Test non-empty shallow array literal ElementsKind transitions.
(function TestShallowArrayLiteralTransitions() {
  gc();
  function makeLiteral() {
    return [1, 2, 3];
  }
  prepareUnoptimized(makeLiteral);

  let a0 = makeLiteral();
  assertTrue(__native_HasSmiElements(a0));

  let a1 = makeLiteral();
  a1[0] = 2.5;
  assertTrue(__native_HasDoubleElements(a1));

  let a2 = makeLiteral();
  assertTrue(__native_HasDoubleElements(a2));
  a2[1] = 'str';
  assertTrue(__native_HasObjectElements(a2));

  let a3 = makeLiteral();
  assertTrue(__native_HasObjectElements(a3));
})();

// Test non-Smi shallow array literal transitions (DOUBLE -> OBJECT,
// DOUBLE -> HOLEY_DOUBLE, OBJECT -> HOLEY_ELEMENTS).
(function TestNonSmiShallowArrayLiteralTransitions() {
  gc();
  function makeDoubleToObj() {
    return [1.1, 2.2];
  }
  prepareUnoptimized(makeDoubleToObj);

  let d0 = makeDoubleToObj();
  assertTrue(__native_HasDoubleElements(d0));
  assertFalse(__native_HasHoleyElements(d0));
  d0[0] = 'obj';
  assertTrue(__native_HasObjectElements(d0));
  let d1 = makeDoubleToObj();
  assertTrue(__native_HasObjectElements(d1));
  assertFalse(__native_HasHoleyElements(d1));

  function makeDoubleToHoley() {
    return [1.1, 2.2];
  }
  prepareUnoptimized(makeDoubleToHoley);

  let dh0 = makeDoubleToHoley();
  assertTrue(__native_HasDoubleElements(dh0));
  assertFalse(__native_HasHoleyElements(dh0));
  dh0[5] = 3.3;
  assertTrue(__native_HasDoubleElements(dh0));
  assertTrue(__native_HasHoleyElements(dh0));
  let dh1 = makeDoubleToHoley();
  assertTrue(__native_HasDoubleElements(dh1));
  assertTrue(__native_HasHoleyElements(dh1));

  function makeObjToHoley() {
    return ['a', 'b'];
  }
  prepareUnoptimized(makeObjToHoley);

  let oh0 = makeObjToHoley();
  assertTrue(__native_HasObjectElements(oh0));
  assertFalse(__native_HasHoleyElements(oh0));
  oh0[5] = 'c';
  assertTrue(__native_HasObjectElements(oh0));
  assertTrue(__native_HasHoleyElements(oh0));
  let oh1 = makeObjToHoley();
  assertTrue(__native_HasObjectElements(oh1));
  assertTrue(__native_HasHoleyElements(oh1));
})();

// Test chained transitions on the same array instance without intermediate
// allocations (PACKED_SMI -> PACKED_DOUBLE -> PACKED_ELEMENTS ->
// HOLEY_ELEMENTS).
(function TestChainedTransitionsOnSameArray() {
  gc();
  function make() {
    return [1, 2];
  }
  prepareUnoptimized(make);

  let a = make();
  assertTrue(__native_HasSmiElements(a));
  assertFalse(__native_HasHoleyElements(a));

  a[0] = 1.5;
  assertTrue(__native_HasDoubleElements(a));
  assertFalse(__native_HasHoleyElements(a));

  a[0] = 'obj';
  assertTrue(__native_HasObjectElements(a));
  assertFalse(__native_HasHoleyElements(a));

  a[10] = 'holey';
  assertTrue(__native_HasObjectElements(a));
  assertTrue(__native_HasHoleyElements(a));

  let next = make();
  assertTrue(__native_HasObjectElements(next));
  assertTrue(__native_HasHoleyElements(next));
})();

// Test object literal with nested array literal (Runtime_CreateObjectLiteral /
// DeepCopy) recording the inner array in AllocationSiteCache.
(function TestObjectLiteralWithNestedArray() {
  gc();
  function makeObj() {
    return { x: 1, arr: [1, 2] };
  }
  prepareUnoptimized(makeObj);

  let o0 = makeObj();
  assertTrue(__native_HasSmiElements(o0.arr));
  o0.arr[0] = 1.5;
  assertTrue(__native_HasDoubleElements(o0.arr));

  let o1 = makeObj();
  assertTrue(__native_HasDoubleElements(o1.arr));
  o1.arr[0] = 'obj';
  assertTrue(__native_HasObjectElements(o1.arr));

  let o2 = makeObj();
  assertTrue(__native_HasObjectElements(o2.arr));
})();

// Test Array.prototype.push transitions updating AllocationSite via cache.
(function TestArrayPushTransitions() {
  gc();
  function makePushLit() {
    return [];
  }
  prepareUnoptimized(makePushLit);

  let a0 = makePushLit();
  assertTrue(__native_HasSmiElements(a0));
  a0.push(1.5);
  assertTrue(__native_HasDoubleElements(a0));

  let a1 = makePushLit();
  assertTrue(__native_HasDoubleElements(a1));
  a1.push('obj');
  assertTrue(__native_HasObjectElements(a1));

  let a2 = makePushLit();
  assertTrue(__native_HasObjectElements(a2));

  function makePushCtor() {
    return new Array();
  }
  prepareUnoptimized(makePushCtor);

  let b0 = makePushCtor();
  assertTrue(__native_HasSmiElements(b0));
  b0.push(1.5);
  assertTrue(__native_HasDoubleElements(b0));

  let b1 = makePushCtor();
  assertTrue(__native_HasDoubleElements(b1));
  b1.push('obj');
  assertTrue(__native_HasObjectElements(b1));

  let b2 = makePushCtor();
  assertTrue(__native_HasObjectElements(b2));
})();

// Test batch allocation before transition and cache clearing across GC.
(function TestBatchAndGC() {
  gc();
  function makeBatchItem() {
    return [10, 20];
  }
  prepareUnoptimized(makeBatchItem);

  let batch = [];
  for (let i = 0; i < 16; i++) {
    batch.push(makeBatchItem());
  }
  assertTrue(__native_HasSmiElements(batch[0]));
  batch[0][0] = 3.14;
  assertTrue(__native_HasDoubleElements(batch[0]));

  let after = makeBatchItem();
  assertTrue(__native_HasDoubleElements(after));

  // Verify GC prologue clears the cache safely without dangling pointers.
  gc();
  batch[1][0] = {};
  let afterGC = makeBatchItem();
  assertTrue(__native_HasDoubleElements(afterGC));
})();

// Test Array constructor ElementsKind transitions.
(function TestArrayConstructorTransitions() {
  gc();
  function makeConstructed() {
    return new Array(1, 2, 3);
  }
  prepareUnoptimized(makeConstructed);

  let a0 = makeConstructed();
  assertTrue(__native_HasSmiElements(a0));

  let a1 = makeConstructed();
  a1[0] = 1.25;
  assertTrue(__native_HasDoubleElements(a1));

  let a2 = makeConstructed();
  assertTrue(__native_HasDoubleElements(a2));
})();

// Test nested array literal inner AllocationSite transitions.
(function TestNestedArrayLiteralTransitions() {
  gc();
  function makeNested() {
    return [[1, 2], [3, 4]];
  }
  prepareUnoptimized(makeNested);

  let n0 = makeNested();
  assertTrue(__native_HasSmiElements(n0[0]));
  assertTrue(__native_HasSmiElements(n0[1]));

  let n1 = makeNested();
  n1[1][0] = 1.5;
  assertTrue(__native_HasDoubleElements(n1[1]));

  let n2 = makeNested();
  assertTrue(__native_HasSmiElements(n2[0]));
  assertTrue(__native_HasDoubleElements(n2[1]));
})();

// Test 0-arg and 1-arg Array constructor transitions.
(function TestZeroAndOneArgArrayConstructor() {
  gc();
  function makeZeroArg() {
    return new Array();
  }
  function makeOneArg() {
    return new Array(4);
  }
  prepareUnoptimized(makeZeroArg);
  prepareUnoptimized(makeOneArg);

  let z0 = makeZeroArg();
  assertTrue(__native_HasSmiElements(z0));
  z0[0] = 2.5;
  assertTrue(__native_HasDoubleElements(z0));
  let z1 = makeZeroArg();
  assertTrue(__native_HasDoubleElements(z1));
  z1[0] = 'obj';
  assertTrue(__native_HasObjectElements(z1));
  let z2 = makeZeroArg();
  assertTrue(__native_HasObjectElements(z2));

  let o0 = makeOneArg();
  assertTrue(__native_HasSmiElements(o0));
  assertTrue(__native_HasHoleyElements(o0));
  o0[0] = 3.5;
  assertTrue(__native_HasDoubleElements(o0));
  let o1 = makeOneArg();
  assertTrue(__native_HasDoubleElements(o1));
  assertTrue(__native_HasHoleyElements(o1));
  o1[0] = 'obj';
  assertTrue(__native_HasObjectElements(o1));
  assertTrue(__native_HasHoleyElements(o1));
  let o2 = makeOneArg();
  assertTrue(__native_HasObjectElements(o2));
  assertTrue(__native_HasHoleyElements(o2));
})();

// Test warmed-up ElementsTransitionAndStore IC stub hitting
// TrapAllocationSiteInCache.
(function TestWarmedElementsTransitionStub() {
  gc();
  function transitionToDouble(arr, val) {
    arr[0] = val;
  }
  prepareUnoptimized(transitionToDouble);
  function makeDummy1() {
    return [1, 2];
  }
  function makeDummy2() {
    return [1, 2];
  }
  prepareUnoptimized(makeDummy1);
  prepareUnoptimized(makeDummy2);

  // Call 1 makes the IC monomorphic on PACKED_DOUBLE_ELEMENTS; call 2 passes
  // a fresh PACKED_SMI_ELEMENTS array so the IC becomes polymorphic with
  // ElementsTransitionAndStore.
  transitionToDouble(makeDummy1(), 1.5);
  transitionToDouble(makeDummy2(), 1.5);

  function makeFreshSmi() {
    return [10, 20];
  }
  prepareUnoptimized(makeFreshSmi);

  let a0 = makeFreshSmi();
  assertTrue(__native_HasSmiElements(a0));
  transitionToDouble(a0, 2.5);
  assertTrue(__native_HasDoubleElements(a0));

  let a1 = makeFreshSmi();
  assertTrue(__native_HasDoubleElements(a1));
})();

// Test cache collision/eviction (>256 allocations) without crash or corruption.
(function TestCacheCollisionEviction() {
  gc();
  function makeEvicted() {
    return [1, 2];
  }
  function makeOther() {
    return [];
  }
  prepareUnoptimized(makeEvicted);
  prepareUnoptimized(makeOther);

  let first = makeEvicted();
  for (let i = 0; i < 4096; i++) {
    makeOther();
  }
  // `first` has been evicted from the 256-entry direct-mapped cache.
  first[0] = 1.5;
  assertTrue(__native_HasDoubleElements(first));

  // Clear young generation after the 4,096 allocations so `next` cannot trigger
  // a Scavenge before its elements kind transition.
  gc();

  // Because `first` was evicted, `makeEvicted`'s AllocationSite is still SMI.
  let next = makeEvicted();
  assertTrue(__native_HasSmiElements(next));
  next[0] = 1.5;
  assertTrue(__native_HasDoubleElements(next));
  let afterNext = makeEvicted();
  assertTrue(__native_HasDoubleElements(afterNext));
})();

// Test non-JSArray receiver (object with indexed elements) does not corrupt
// cache.
(function TestNonJSArrayIndexedTransition() {
  gc();
  function storeElement(obj, val) {
    obj[0] = val;
  }
  prepareUnoptimized(storeElement);

  for (let i = 0; i < 5; i++) {
    let o = {};
    o[0] = 1;
    storeElement(o, 1.5);
    assertEquals(1.5, o[0]);
  }
})();
