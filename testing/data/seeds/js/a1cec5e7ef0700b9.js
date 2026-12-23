const re = /a/;

function exec(s) {
  return re.exec(s);
}

__native_PrepareFunctionForOptimization(exec);
assertEquals(["a"], exec("a"));
__native_OptimizeMaglevOnNextCall(exec);
assertEquals(["a"], exec("a"));

// Not exposed to fuzzers; without --fuzzing this would fail a debug check in
// RegExpPrototypeExecFast.
__native_SetForceSlowPath(true);
assertEquals(["a"], exec("a"));
