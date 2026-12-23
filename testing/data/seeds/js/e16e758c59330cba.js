function test() {
  // Loop to force OSR.
  var j = 0;
  for (var i = 0; i < 80000; i++) {
    j++;
  }

  function SarShr(val) {
    return val >> (-2 >>> 0);
  }

  var K3 = 0x80000000;
  __native_PrepareFunctionForOptimization(SarShr);
  assertEquals(-2, SarShr(K3 | 0));
  assertEquals(-2, SarShr(K3 | 0));
  __native_OptimizeFunctionOnNextCall(SarShr);
  assertEquals(-2, SarShr(K3 | 0));
}

test();
//test();
