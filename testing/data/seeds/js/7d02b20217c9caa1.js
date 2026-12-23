function f(x) {
  var y = 0;
  for (var i = 0; i < x; i++) {
    y = 1;
  }
  return y;
}

let keep_going = 10000000;  // A counter to avoid test hangs on failure.

function g() {
  // Test that normal tiering (without OptimizeFooOnNextCall) works.
  // We test the entire pipeline, i.e. Ignition-SP-ML-TF.

  f(10);

  if (__native_IsSparkplugEnabled()) {
    while (!__native_ActiveTierIsSparkplug(f) && --keep_going) f(10);
    assertTrue(__native_ActiveTierIsSparkplug(f));
  }

  if (__native_IsMaglevEnabled()) {
    while (!__native_ActiveTierIsMaglev(f) && --keep_going) f(10);
    assertTrue(__native_ActiveTierIsMaglev(f));
  }

  if (__native_IsTurbofanEnabled()) {
    while (!__native_ActiveTierIsTurbofan(f) && --keep_going) f(10);
    assertTrue(__native_ActiveTierIsTurbofan(f));

    f(10);
    assertTrue(__native_ActiveTierIsTurbofan(f));
  }
}
__native_NeverOptimizeFunction(g);

g();
