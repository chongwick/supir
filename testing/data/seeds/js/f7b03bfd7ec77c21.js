{
  RegExp.prototype.valueOf = function() { return 44; }

  function foo(a) {
    for (var i = 0; i < 100; ++i) {
      a = new RegExp(a);
    }
    return a;
  }

  function stuff() {
    return "" + foo("hello");
  }

  function test() {
    for (var i = 0; i < 100; ++i) {
      assertEquals(stuff(), "44");
    }
  }

  test();

  __native_PrepareFunctionForOptimization(stuff);
  __native_OptimizeMaglevOnNextCall(stuff);
  test();
}

// Modified StringWrapper valueOf.
{
  String.prototype.valueOf = function() { return 54; }

  function foo(a) {
    for (var i = 0; i < 100; ++i) {
      a = new String(a);
    }
    return a;
  }

  function stuff() {
    return "" + foo("hello");
  }

  function test() {
    for (var i = 0; i < 100; ++i) {
      assertEquals(stuff(), "54");
    }
  }

  test();

  __native_PrepareFunctionForOptimization(stuff);
  __native_OptimizeMaglevOnNextCall(stuff);
  test();
}
