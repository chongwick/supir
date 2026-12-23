var g;
function noneager() {
  if (g()) fail(x);
  if (x) {}
};

function greedy() {
  noneager();
}

function foo() {
  try {
    greedy();
  } catch (e) {}
}

__native_PrepareFunctionForOptimization(noneager);
__native_PrepareFunctionForOptimization(greedy);
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
