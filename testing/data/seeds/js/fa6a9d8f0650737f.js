function trigger() {
  let gen = (function*() {})();
  for (let minus_one = -1; true;) {
    __native__GeneratorClose(gen);
    [].forEach(minus_one);
  }
}

__native_PrepareFunctionForOptimization(trigger);
try { trigger(); } catch(e) {}
try { trigger(); } catch(e) {}
__native_OptimizeMaglevOnNextCall(trigger);
try { trigger(); } catch(e) {}
