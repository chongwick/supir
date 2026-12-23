function f() {
  let i = 0;
  let j = 0;

  while (i < 1) {
    j = i;
    i++;
  }

  return j;
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeMaglevOnNextCall(f);
f();
