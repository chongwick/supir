function Load(o) {
  return o.outer.x | o.outer.inner.y;
}

function StoreXY(o, x, y) {
  o.outer.x = x;
  o.outer.inner.y = y;
}

function LoadXY(x, y) {
  var object = {
    outer: {
      x: 0,
      inner: { y: 0 }
    }
  };
  StoreXY(object, x, y);
  return Load(object);
}

__native_PrepareFunctionForOptimization(LoadXY);
for (var i = 0; i < 5; i++) LoadXY(i, i);
__native_OptimizeFunctionOnNextCall(LoadXY);
LoadXY(6, 6);
assertEquals(42 | 87, LoadXY(42, 87));
assertEquals(42 | 87, LoadXY(42, 87));
assertEquals(42 | 99, LoadXY(42, "99"));
