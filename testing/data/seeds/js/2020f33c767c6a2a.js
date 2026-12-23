function inlined(x) {
  if (x < 10) {
    x;
  } else {
    x;
  }
  // At a merge point, we should not think that we are merging the
  // caller function Phi node.
}

function foo(y) {
  y < 10;
  let a = 1;
  let b = 2;
  for (let i = 0; i < y; i++) {
    inlined(i); // Phi (representing i) can leak to the inlined function.
  }
}

__native_PrepareFunctionForOptimization(inlined);
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
