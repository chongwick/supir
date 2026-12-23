function test(object, prototype) {
  var result;
  Object.defineProperty(prototype, "nonstrict", {
    get: function() { result = this; },
    set: function(v) { result = this; }
  });
  Object.defineProperty(prototype, "strict", {
    get: function() { "use strict"; result = this; },
    set: function(v) { "use strict"; result = this; }
  });

  (function() {
    function nonstrict(s) {
      return s.nonstrict;
    }
    function strict(s) {
      return s.strict;
    }

    __native_PrepareFunctionForOptimization(nonstrict);
    nonstrict(object);
    nonstrict(object);
    __native_OptimizeFunctionOnNextCall(nonstrict);
    result = undefined;
    nonstrict(object);
    assertEquals("object", typeof result);

    __native_PrepareFunctionForOptimization(strict);
    strict(object);
    strict(object);
    __native_OptimizeFunctionOnNextCall(strict);
    result = undefined;
    strict(object);
    assertEquals(typeof object, typeof result);
  })();

  (function() {
    function nonstrict(s) {
      return s.nonstrict = 10;
    }
    function strict(s) {
      return s.strict = 10;
    }

    __native_PrepareFunctionForOptimization(nonstrict);
    nonstrict(object);
    nonstrict(object);
    __native_OptimizeFunctionOnNextCall(nonstrict);
    result = undefined;
    nonstrict(object);
    assertEquals("object", typeof result);

    __native_PrepareFunctionForOptimization(strict);
    strict(object);
    strict(object);
    __native_OptimizeFunctionOnNextCall(strict);
    result = undefined;
    strict(object);
    assertEquals(object, result);
  })();
}

test(1, Number.prototype);
test("string", String.prototype);
test(true, Boolean.prototype);
