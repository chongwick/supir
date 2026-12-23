(function() {
  const iarr = [0,1,2];
  const darr = [0.0, 2.0, 3.3];

  function indexOf(arr, val) {
    return arr.indexOf(val);
  }

  __native_PrepareFunctionForOptimization(indexOf);
  assertEquals(0, indexOf(iarr, 0));
  assertEquals(0, indexOf(darr, 0));
  assertEquals(2, indexOf(iarr, 2));
  assertEquals(1, indexOf(darr, 2));

  // JSCallReducer for indexOf will not reduce
  // because it only works with single map
  __native_OptimizeFunctionOnNextCall(indexOf);

  assertEquals(0, indexOf(iarr, 0));
  assertEquals(0, indexOf(darr, 0));
})();

(function() {
  const iarr = [0,1,2];

  function indexOf(arr, val) {
    return arr.indexOf(val);
  }

  __native_PrepareFunctionForOptimization(indexOf);
  assertEquals(0, indexOf(iarr, 0));
  assertEquals(2, indexOf(iarr, 2));

  __native_OptimizeFunctionOnNextCall(indexOf);

  assertEquals(0, indexOf(iarr, 0));

  const darr = [0.0, 2.0, 3.3];
  // deopt because of map change
  assertEquals(0, indexOf(darr, 0));
})();

(function() {
  const iarr = [,3];

  function indexOf(arr, val) {
    return arr.indexOf(val);
  }

  __native_PrepareFunctionForOptimization(indexOf);
  iarr.__proto__ = [2];
  assertEquals(-1, indexOf(iarr, 0));
  assertEquals(0, indexOf(iarr, 2));

  __native_OptimizeFunctionOnNextCall(indexOf);

  assertEquals(-1, indexOf(iarr, 0));

  assertEquals(0, indexOf(iarr, 2));
})();

(function() {
  const iarr = [,3];

  function indexOf(arr, val) {
    return arr.indexOf(val);
  }

  __native_PrepareFunctionForOptimization(indexOf);
  assertEquals(-1, indexOf(iarr, 2));
  assertEquals(1, indexOf(iarr, 3));

  __native_OptimizeFunctionOnNextCall(indexOf);
  assertEquals(-1, indexOf(iarr, 2));

  // deopt because of map change
  iarr.__proto__ = [2];
  assertEquals(0, indexOf(iarr, 2));
})();

(function TestIndexOfFromIndexTruncation() {
  function indexof_in_range_neg(arr, val) { return arr.indexOf(val, -3); }
  function indexof_in_range_pos(arr, val) { return arr.indexOf(val, 3); }

  function indexof_extreme_neg(arr, val) { return arr.indexOf(val, -2147483649); }

  function indexof_extreme_pos(arr, val) { return arr.indexOf(val, 2147483648); }
  function indexof_extreme_huge(arr, val) { return arr.indexOf(val, 1e15); }

  const test_fns = [
    indexof_in_range_neg,
    indexof_in_range_pos,
    indexof_extreme_neg,
    indexof_extreme_pos,
    indexof_extreme_huge,
  ];

  for (let f of test_fns) __native_PrepareFunctionForOptimization(f);

  assertEquals(0, indexof_in_range_neg([1, 2, 3], 1));
  assertEquals(-1, indexof_in_range_pos([1, 2, 3], 1));

  assertEquals(0, indexof_extreme_neg([1, 2, 3], 1));
  assertEquals(-1, indexof_extreme_pos([1, 2, 3], 1));
  assertEquals(-1, indexof_extreme_huge([1, 2, 3], 1));

  for (let f of test_fns) __native_OptimizeFunctionOnNextCall(f);

  assertEquals(0, indexof_in_range_neg([1, 2, 3], 1));
  assertEquals(-1, indexof_in_range_pos([1, 2, 3], 1));

  assertEquals(0, indexof_extreme_neg([1, 2, 3], 1));
  assertEquals(-1, indexof_extreme_pos([1, 2, 3], 1));
  assertEquals(-1, indexof_extreme_huge([1, 2, 3], 1));

  assertTrue(isOptimized(indexof_in_range_neg));
  assertTrue(isOptimized(indexof_in_range_pos));

  assertFalse(isOptimized(indexof_extreme_neg));
  assertFalse(isOptimized(indexof_extreme_pos));
  assertFalse(isOptimized(indexof_extreme_huge));
})();

// This pollutes the Array prototype, so we should not run more tests
// in the same environment after this.
(function () {
  var array = [,];

  function indexOf(val) {
    return array.indexOf(val);
  }

  __native_PrepareFunctionForOptimization(indexOf);
  indexOf(6); indexOf(6);

  __native_OptimizeFunctionOnNextCall(indexOf);
  assertEquals(indexOf(6), -1);

  array.__proto__.push(6);
  // deopt because of no_elements_protector
  assertEquals(indexOf(6), 0);
})();
