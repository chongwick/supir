const large_non_smi = 0x40000000;

let arr = [];

function foo() {
  return arr[large_non_smi];
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo());
