function add(a, b) {
  return a + b;
}

function osr_entry_loop(n) {
  let s = 0;
  let f = 0.5;
  for (let i = 0; i < n; i++) {
    __native_OptimizeOsr();
    s = add(s, i);
    f = add(f, 1.5);
  }
  return s + f;
}
__native_PrepareFunctionForOptimization(add);
__native_PrepareFunctionForOptimization(osr_entry_loop);
assertEquals(220.5, osr_entry_loop(20));

function osr_outer_loop(n) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    __native_OptimizeOsr();
    for (let j = 0; j < n; j++) {
      s = add(s, j);
    }
  }
  return s;
}
__native_PrepareFunctionForOptimization(osr_outer_loop);
assertEquals(3800, osr_outer_loop(20));
