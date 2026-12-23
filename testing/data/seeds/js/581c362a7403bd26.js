let v15 = 0;
const v22 = [];
let v23 = -1;
function f25(a) {
  (() => {
      v23--;
      function C(b) {}
      new C(a);
  })();
}
__native_PrepareFunctionForOptimization(f25);
f25({});
__native_OptimizeFunctionOnNextCall(f25);
f25({});
