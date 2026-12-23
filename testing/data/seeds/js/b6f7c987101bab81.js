function test(f, optimize, recompile) {
  __native_PrepareFunctionForOptimization(f);
  f(1, 2);
  f(2, 3);
  __native_DisableOptimizationFinalization();
  optimize(f);
  // No stack checks (JS calls/loops) may happen between this call and
  // %ForceFlush below: Maglev jobs are finalized by a stack-guard interrupt
  // that %DisableOptimizationFinalization does not suppress.
  f(3, 4);
  __native_WaitForBackgroundOptimization();
  // Flush the bytecode and feedback vector while the job awaits finalization.
  __native_ForceFlush(f);
  // Optionally recompile lazily, which only reallocates the closure feedback
  // cell array, not the feedback vector.
  if (recompile) f(4, 5);
  __native_FinalizeOptimization();
  assertEquals(9, f(4, 5));
}

function optimizeMaglev(f) { __native_OptimizeMaglevOnNextCall(f, "concurrent"); }
function optimizeTurbofan(f) { __native_OptimizeFunctionOnNextCall(f, "concurrent"); }

function maglev1(a, b) { return a + b; }
test(maglev1, optimizeMaglev, false);
function maglev2(a, b) { return a + b; }
test(maglev2, optimizeMaglev, true);

function turbofan1(a, b) { return a + b; }
test(turbofan1, optimizeTurbofan, false);
function turbofan2(a, b) { return a + b; }
test(turbofan2, optimizeTurbofan, true);
