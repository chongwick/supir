function store_field(o, v) {
  o.x = 17; // Tagged field, no write barrier
  o.y = v; // Tagged field, with write barrier
  o.z = 12.29; // Double field
  return o;
}

let o = { x : 42, y : 10, z : 14.58 };

__native_PrepareFunctionForOptimization(store_field);
assertEquals({ x : 17, y : undefined, z : 12.29 }, store_field(o));
o = { x : 42, y : 10, z : 14.58 }; // Resetting {o}
__native_OptimizeFunctionOnNextCall(store_field);
assertEquals({ x : 17, y : undefined, z : 12.29 }, store_field(o));
assertOptimized(store_field);
