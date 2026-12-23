(function() {
  "use strict";
  function foo() { return Reflect.get(); }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo);
  assertThrows(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo);
})();
(function() {
  "use strict";
  function foo(o) { return Reflect.get(o); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(undefined, foo({}));
  assertEquals(undefined, foo({}));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(undefined, foo({}));
})();
(function() {
  "use strict";
  function foo(o) { return Reflect.get(o); }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo.bind(undefined, 1));
  assertThrows(foo.bind(undefined, undefined));
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo.bind(undefined, 'o'));
})();

// Test Reflect.get within try/catch.
(function() {
  const o = {x: 10};
  "use strict";
  function foo() {
    try {
      return Reflect.get(o, "x");
    } catch (e) {
      return 1;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(10, foo());
  assertEquals(10, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(10, foo());
})();
(function() {
  "use strict";
  const o = {};
  function foo(n) {
    try {
      return Reflect.get(o, n);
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
