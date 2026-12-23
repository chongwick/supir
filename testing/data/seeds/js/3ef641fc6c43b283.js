(function() {
  "use strict";
  function foo() { return Reflect.has(); }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo);
  assertThrows(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo);
})();
(function() {
  "use strict";
  function foo(o) { return Reflect.has(o); }

  __native_PrepareFunctionForOptimization(foo);
  assertFalse(foo({}));
  assertFalse(foo({}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFalse(foo({}));
})();
(function() {
  "use strict";
  function foo(o) { return Reflect.has(o); }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo.bind(undefined, 1));
  assertThrows(foo.bind(undefined, undefined));
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo.bind(undefined, 'o'));
})();

// Test Reflect.has within try/catch.
(function() {
  "use strict";
  function foo() {
    try {
      return Reflect.has();
    } catch (e) {
      return 1;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(1, foo());
  assertEquals(1, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo());
})();
(function() {
  "use strict";
  const o = {};
  function foo(n) {
    try {
      return Reflect.has(o, n);
    } catch (e) {
      return 1;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(1, foo({[Symbol.toPrimitive]() { throw new Error(); }}));
  assertEquals(1, foo({[Symbol.toPrimitive]() { throw new Error(); }}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(1, foo({[Symbol.toPrimitive]() { throw new Error(); }}));
})();
