(function() {
  "use strict";
  function bar() { return this; }
  function foo() { return bar.apply(this, null); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(42, foo.call(42));
  assertEquals(42, foo.call(42));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(42, foo.call(42));
})();
(function() {
  "use strict";
  function bar() { return this; }
  function foo() { return bar.apply(this, undefined); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(42, foo.call(42));
  assertEquals(42, foo.call(42));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(42, foo.call(42));
})();

// Test Function.prototype.apply within try/catch.
(function() {
  "use strict";
  function foo(bar) {
    try {
      return Function.prototype.apply.call(bar, bar, arguments);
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
  function foo(bar) {
    try {
      return Function.prototype.apply.call(bar, bar, bar);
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

// Test Function.prototype.apply with wrong number of arguments.
(function() {
  "use strict";
  function bar() { return this; }
  function foo() { return bar.apply(); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(undefined, foo());
  assertEquals(undefined, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(undefined, foo());
})();
(function() {
  "use strict";
  function bar() { return this; }
  function foo() { return bar.apply(this); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(42, foo.call(42));
  assertEquals(42, foo.call(42));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(42, foo.call(42));
})();
(function() {
  "use strict";
  function bar() { return this; }
  function foo() { return bar.apply(this, arguments, this); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(42, foo.call(42));
  assertEquals(42, foo.call(42));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(42, foo.call(42));
})();

// Test proper order of callable check and array-like iteration
// in Function.prototype.apply.
(function() {
  var dummy_length_counter = 0;
  var dummy = { get length() { ++dummy_length_counter; return 0; } };

  function foo() {
    return Function.prototype.apply.call(undefined, this, dummy);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo, TypeError);
  assertThrows(foo, TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo, TypeError);
  assertEquals(0, dummy_length_counter);
})();
(function() {
  var dummy_length_counter = 0;
  var dummy = { get length() { ++dummy_length_counter; return 0; } };

  function foo() {
    return Function.prototype.apply.call(null, this, dummy);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo, TypeError);
  assertThrows(foo, TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo, TypeError);
  assertEquals(0, dummy_length_counter);
})();
(function() {
  var dummy_length_counter = 0;
  var dummy = { get length() { ++dummy_length_counter; return 0; } };

  function foo() {
    return Function.prototype.apply.call(null, this, dummy);
  }

  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo, TypeError);
  assertThrows(foo, TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo, TypeError);
  assertEquals(0, dummy_length_counter);
})();
