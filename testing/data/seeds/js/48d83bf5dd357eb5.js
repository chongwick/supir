function f(x) {
  var y = 0;
  for (var i = 0; i < x; i++) {
    y = 1;
  }
  return y;
}

function g() {
  // Test that normal tiering (without OptimizeMaglevOnNextCall) works.
  for (let i = 0; i < 1000; i++) {
    if (__native_ActiveTierIsMaglev(f)) break;
    f(10);
  }
}
__native_NeverOptimizeFunction(g);

g();

assertTrue(__native_ActiveTierIsMaglev(f));
