class C extends Array {};
__native_NeverOptimizeFunction(C);

for (let i = 0; i < 3; i++) {

  function store_global() { global = new C(); };
  store_global();
  __native_PrepareFunctionForOptimization(store_global);
  store_global();
  __native_OptimizeFunctionOnNextCall(store_global);
  store_global();

  new C(42);

  function load_global() { global.p1 = {}; global.p2 = {}; }
  if (i) {
    load_global();
    __native_PrepareFunctionForOptimization(load_global);
    load_global();
    __native_OptimizeFunctionOnNextCall(load_global);
    load_global();
  }

}
