(function() {
  function Goo() {}
  Goo.prototype = 42;

  function opt() { return Goo; }

  __native_PrepareFunctionForOptimization(opt);
  opt();
  __native_OptimizeFunctionOnNextCall(opt, "concurrent");
  // Queues the background job. The recompilation delay keeps it from running
  // until the initial map below has been installed.
  opt();

  new Goo();

  __native_WaitForBackgroundOptimization();
  assertSame(Goo, opt());
})();
