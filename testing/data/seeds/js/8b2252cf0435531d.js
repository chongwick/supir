function f() {
  do {
  } while (true);
}

function boom(x) {
  switch (x) {
    case 1:
    case f():
      return;
  }
};
__native_PrepareFunctionForOptimization(boom);
__native_OptimizeFunctionOnNextCall(boom);
boom(1);
