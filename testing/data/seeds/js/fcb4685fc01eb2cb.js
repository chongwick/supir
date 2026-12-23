const arr = [1, , , , , 1.1];

function opt_me() {
  for (let i = 0; i < 5; i++) {
    const ele = arr[i];
    const arr2 = Array(ele, i);
    function inner() {
      arr2.join();
      arr.__proto__ = ele;
    }
    inner();
  }
}

__native_PrepareFunctionForOptimization(opt_me);
opt_me();
__native_OptimizeMaglevOnNextCall(opt_me);
opt_me();
