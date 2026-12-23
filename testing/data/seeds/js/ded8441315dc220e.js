let counter = 1;
function g() {
  return counter-- != 0;
}
__native_NeverOptimizeFunction(g);

function f(c) {
  let i = 0;
  if (c) { g() }
  // The following loop will have 2 forward edges and no Phis.
  while (true) {
    if (g()) break;
  }
}

__native_PrepareFunctionForOptimization(f);
f(true);
f(false);

counter = 5;
__native_OptimizeFunctionOnNextCall(f);
f();
