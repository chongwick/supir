function get_false() {
  return false;
}

function get_fn() {
  return get_false;
}

function outer(n, limit) {
  let f = get_fn();
  let i = 0;
  while (i < n && (i < limit || get_false())) {
    i++;
  }
  return f === get_false ? i : -1;
}

__native_PrepareFunctionForOptimization(get_false);
__native_PrepareFunctionForOptimization(get_fn);
__native_PrepareFunctionForOptimization(outer);
assertEquals(10, outer(10, 10));
assertEquals(0, outer(10, 0));
__native_OptimizeFunctionOnNextCall(outer);
assertEquals(10, outer(10, 10));
assertEquals(0, outer(10, 0));
assertEquals(3, outer(10, 3));
assertEquals(0, outer(0, 10));
