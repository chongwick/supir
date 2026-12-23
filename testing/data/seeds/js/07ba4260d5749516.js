function g() { }
__native_NeverOptimizeFunction(g);

function multi_pred_loop(x) {
  let i = 0;
  if (x == 1) {
    g();
  } else {
    g();
  }
  while (i < 5) {
    i++;
    // Putting a call in the loop so that it cannot be peeled (because it's
    // not "trivial" anymore).
    g();
  }
  return i;
}

__native_PrepareFunctionForOptimization(multi_pred_loop);
assertEquals(5, multi_pred_loop(1));
assertEquals(5, multi_pred_loop(2));
__native_OptimizeFunctionOnNextCall(multi_pred_loop);
assertEquals(5, multi_pred_loop(1));
assertEquals(5, multi_pred_loop(2));
assertOptimized(multi_pred_loop);
