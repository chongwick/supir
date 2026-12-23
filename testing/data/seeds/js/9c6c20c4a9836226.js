var foo = (function() {
  var x = 42;
  function bar(s) { return x + s; }
  return (function (s) { return bar(s); })
})();

var baz = (function (s) { return foo(s) });

__native_PrepareFunctionForOptimization(baz);
__native_OptimizeFunctionOnNextCall(baz);
assertEquals(42 + 12, baz(12));
