function check(x) { assertEquals(x, "foo"); }

var r = Realm.createAllowCrossRealmAccess();
var f = Realm.eval(r, `
    function f(func) {
      // The call to Function.prototype.apply is across native contexts so
      // cannot be elided. However the compiler should be able to call the
      // builtin directly rather than via the trampoline Code object. This isn't
      // easy to test, but here we at least check that it doesn't crash due to
      // calling a builtin Code object incorrectly (Function.Prototype.apply).
      return func.apply(undefined, ["foo"]);
    }

    f;`);

__native_PrepareFunctionForOptimization(f);

f(check);
f(check);

__native_OptimizeFunctionOnNextCall(f);

f(check);
