function foo(a) {
  let x = 0;
  for (let i = 0; i < 5; i++) {
    const y = x++;
    try {
      a.with(y, ...undefined, y);
    } catch {}
    "NFKD"["startsWith"]("startsWith", x);
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
