function store_glob() {
  glob_a = 42;
}

__native_PrepareFunctionForOptimization(store_glob);
store_glob();
assertEquals(glob_a, 42);
glob_a = 25;
__native_OptimizeFunctionOnNextCall(store_glob);
store_glob();
assertEquals(glob_a, 42);
assertOptimized(store_glob);
