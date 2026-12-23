let o0 = { };
o0 = -2027262633;
const v4 = Reflect;

function f5() {
  o0 = v4;
}


__native_PrepareFunctionForOptimization(f5);
// not collecting feedback.

__native_OptimizeFunctionOnNextCall(f5);
f5();
