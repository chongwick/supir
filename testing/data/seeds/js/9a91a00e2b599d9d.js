function f0(a2) {
  let v3;
  try { v3 = a2(); } catch (e) {}
  let v4 = 0;
  do {
    for (let i5 = v4; i5 < 2;) {
      i5 / i5 != v3;
      break;
    }
    v4++;
  } while (v4 < 5)
}

__native_PrepareFunctionForOptimization(f0);
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
