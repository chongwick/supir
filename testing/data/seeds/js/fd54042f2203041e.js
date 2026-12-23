function aux(a, b) {
  if (a) {
    a >> b;
  }
}

function opt() {
  let p = Promise;
  ++p;
  // {p} can be anything that evaluates to false but is not inlined.
  return aux(p, "number");
}

__native_PrepareFunctionForOptimization(aux);
aux(1n, 1n);
__native_OptimizeFunctionOnNextCall(aux);
aux(1n, 1n);

__native_PrepareFunctionForOptimization(opt);
opt();
__native_OptimizeFunctionOnNextCall(opt);
opt();
