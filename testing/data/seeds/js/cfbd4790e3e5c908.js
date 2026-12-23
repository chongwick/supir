function foo() {
  const len =[100.1,0.0,-6.632927246554519,-1.5476427391889882e+308][1];
  const i = Array(len);
  "foo"[i];
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
