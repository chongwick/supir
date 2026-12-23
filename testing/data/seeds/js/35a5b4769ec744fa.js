(function () {
  let throwing = false;
  function cmp(a, b) {
    try {
      if (throwing) throw 'caught';
      return a - b;
    } catch (e) {}
  }
  function f() {
    return [4, 13].sort(cmp);
  }
  throwing = true;
  throwing = false;

  // Multiple optimization attempts to increase race probability.
  for (let i = 0; i < 5; i++) {
    __native_PrepareFunctionForOptimization(f);
    f();
    __native_OptimizeFunctionOnNextCall(f);
    f();
  }
})();
