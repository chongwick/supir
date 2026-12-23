(function() {
  const map = new Map();
  map.set(true, true);

  for (let i = 0; i < 10000; i += 1) {
    map.set(i, i);
    map.set(`${i} number`, i);
  }

  function foo(x) {
    return map.has(x);
  }

  __native_PrepareFunctionForOptimization(foo);

  assertFalse(foo(1.5));
  assertTrue(foo(1));

  assertFalse(foo('1.5 number'));
  assertTrue(foo('1 number'));

  assertFalse(foo(false));
  assertTrue(foo(true));

  __native_OptimizeFunctionOnNextCall(foo);

  assertFalse(foo(1.5));
  assertTrue(foo(1));

  assertFalse(foo('1.5 number'));
  assertTrue(foo('1 number'));

  assertFalse(foo(false));
  assertTrue(foo(true));
})();

(function() {
  const set = new Set();
  set.add(true);

  for (let i = 0; i < 10000; i += 1) {
    set.add(i);
    set.add(`${i} number`);
  }

  function foo(x) {
    return set.has(x);
  }

  __native_PrepareFunctionForOptimization(foo);

  assertFalse(foo(1.5));
  assertTrue(foo(1));

  assertFalse(foo('1.5 number'));
  assertTrue(foo('1 number'));

  assertFalse(foo(false));
  assertTrue(foo(true));

  __native_OptimizeFunctionOnNextCall(foo);

  assertFalse(foo(1.5));
  assertTrue(foo(1));

  assertFalse(foo('1.5 number'));
  assertTrue(foo('1 number'));

  assertFalse(foo(false));
  assertTrue(foo(true));
})();
