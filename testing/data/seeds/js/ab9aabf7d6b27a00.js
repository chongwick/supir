(function TestDeoptFromComputedNameInObjectLiteral() {
  function f() {
    var o = {
      toString: function() {
        __native_DeoptimizeFunction(f);
        return "x";
      }
    };

    return {
      [o]() {
        return 23;
      }
    };
  };
  __native_PrepareFunctionForOptimization(f);
  assertEquals(23, f().x());
  assertEquals(23, f().x());
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(23, f().x());
})();

(function TestDeoptFromComputedNameInObjectLiteralWithModifiedPrototype() {
  // The prototype chain should not be used if the definition
  // happens in the object literal.

  Object.defineProperty(Object.prototype, 'x_proto', {
    get: function() {
      return 21;
    },
    set: function() {}
  });

  function f() {
    var o = {
      toString: function() {
        __native_DeoptimizeFunction(f);
        return "x_proto";
      }
    };

    return {
      [o]() {
        return 23;
      }
    };
  };
  __native_PrepareFunctionForOptimization(f);
  assertEquals(23, f().x_proto());
  assertEquals(23, f().x_proto());
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(23, f().x_proto());

  delete Object.prototype.c;

})();

(function TestDeoptFromComputedNameInClassLiteral() {
  function g() {
    var o = {
      toString: function() {
        __native_DeoptimizeFunction(g);
        return "y";
      }
    };

    class C {
      [o]() {
        return 42;
      }
    }

    return new C();
  };
  __native_PrepareFunctionForOptimization(g);
  assertEquals(42, g().y());
  assertEquals(42, g().y());
  __native_OptimizeFunctionOnNextCall(g);
  assertEquals(42, g().y());
})();
