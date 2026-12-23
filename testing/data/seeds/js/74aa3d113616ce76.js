function foo(x) {
  __native_DeoptimizeFunction(run);
  return x;
}

function run() {
  var line = new Array(2);
  for (var n = 3; n > 0; n = n - 1) {
    if (n < foo(line.length)) line = new Array(n);
    line[0] = n;
  }
}

__native_PrepareFunctionForOptimization(run);
assertEquals(void 0, run());
__native_OptimizeFunctionOnNextCall(run);
assertEquals(void 0, run());
