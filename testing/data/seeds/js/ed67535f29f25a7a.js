function foo(should_osr) {
  const a = [1.1, 1.2, 1.3];
  a[8] = 4.2;
  for (let i = 0; i < 2; i++) {
    let x = a[4];
    try {
      if (i > 0) {
        throw {};
      }
      --x;
      Math.abs();
    } catch {}
    if (should_osr) {
      __native_OptimizeOsr();
    }
    if (x != undefined) {
      x &= 1;
    }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(false);

// OSR
foo(true);
