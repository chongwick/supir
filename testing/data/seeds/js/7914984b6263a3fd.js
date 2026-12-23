function reduceLHS() {
  for (var i = 0; i < 2 ;i++) {
    let [q, r] = [1n, 1n];
    r = r - 1n;
    q += 1n;
    q = r;
  }
}

__native_PrepareFunctionForOptimization(reduceLHS);
reduceLHS();
__native_OptimizeFunctionOnNextCall(reduceLHS);
reduceLHS();


function reduceRHS() {
  for (var i = 0; i < 2 ;i++) {
    let [q, r] = [1n, 1n];
    r = 1n - r;
    q += 1n;
    q = r;
  }
}

__native_PrepareFunctionForOptimization(reduceRHS);
reduceRHS();
__native_OptimizeFunctionOnNextCall(reduceRHS);
reduceRHS();
