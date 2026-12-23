function test(fun) {
  __native_PrepareFunctionForOptimization(fun);
  fun();
  fun();
  __native_DisableOptimizationFinalization();
  __native_OptimizeFunctionOnNextCall(fun, "concurrent");
  // Kick off recompilation.
  fun();
  // Tenure cons string after compile graph has been created.
  __native_WaitForBackgroundOptimization();
  gc();
  // In the mean time, concurrent recompiling is still blocked.
  assertUnoptimized(fun);
  // Let concurrent recompilation finish.
  __native_FinalizeOptimization();
  // Concurrent recompilation eventually finishes, embeds tenured cons string.
  assertOptimized(fun);
  // Visit embedded cons string during mark compact.
  gc();
}

function f() {
  return "abcdefghijklmn" + "123456789";
}

function g() {
  return "abcdefghijklmn\u2603" + "123456789";
}

function h() {
  return "abcdefghijklmn\u2603" + "123456789\u2604";
}

test(f);
test(g);
test(h);
