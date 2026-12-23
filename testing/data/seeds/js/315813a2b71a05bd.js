function inner(arr) {
  for (let i = 0; i < 5; i++);
  return arr.entries();
}

function foo(arr) {
  return inner(arr);
}

const arr = [11, 22, 33];

function check(it) {
  let e = it.next();
  assertFalse(e.done);
  assertEquals([0, 11], e.value);
  e = it.next();
  assertFalse(e.done);
  assertEquals([1, 22], e.value);
  e = it.next();
  assertFalse(e.done);
  assertEquals([2, 33], e.value);
  e = it.next();
  assertTrue(e.done);
  assertEquals(undefined, e.value);
}

__native_PrepareFunctionForOptimization(inner);
__native_PrepareFunctionForOptimization(foo);
check(foo(arr));
check(foo(arr));

__native_OptimizeFunctionOnNextCall(foo);
check(foo(arr));
assertOptimized(foo);
