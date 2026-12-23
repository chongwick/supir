function f1(a2) {
  try { this(); } catch (e) {}
  this.x = a2;
  return this;
}

function f5() {
  const v6 = new f1();
  const v7 = new f1(-1801476928);
  for (let i9 = 0; i9 < 1; i9++) {
    v6.x += v7.x;
    try {
      const t0 = "ሴ-------";
      t0("ሴ-------", v6, "ሴ-------", i9, "ሴ-------");
    } catch (e) {}
    ArrayBuffer.d = ArrayBuffer;
    function f19() {
      return f5;
    }
  }
  return f1;
}

__native_PrepareFunctionForOptimization(f1);
__native_PrepareFunctionForOptimization(f5);
f5();

__native_OptimizeFunctionOnNextCall(f5);
f5();
