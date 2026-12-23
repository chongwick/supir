function f() {}
function g() {}
function h() {}

function test(n) {
  h;
  (n == 0 ? f : (n > 0 ? g : h))();
}

__native_EnsureFeedbackVectorForFunction(f);
__native_EnsureFeedbackVectorForFunction(g);

__native_PrepareFunctionForOptimization(test);
test(0);
test(1);
__native_OptimizeFunctionOnNextCall(test);
test(0);
