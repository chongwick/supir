function load_field(o) {
  let x = o.x;
  let y = o.y;
  return x + y;
}

let o = { x : 42, y : 15.71 };

__native_PrepareFunctionForOptimization(load_field);
assertEquals(57.71, load_field(o));
__native_OptimizeFunctionOnNextCall(load_field);
assertEquals(57.71, load_field(o));
assertOptimized(load_field);
