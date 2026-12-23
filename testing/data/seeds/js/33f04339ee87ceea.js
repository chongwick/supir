let arr = [ {x: 1}, {x: 2}, {x: 3}, {x: 4} ];
function foo(a, b) {
  let sum = a + b | 0;
  let index = sum - 2147483645 | 0;
  let val = arr[index];
}
__native_PrepareFunctionForOptimization(foo);
for (let i = 0; i < 20000; i++) {
  foo(1073741822, 1073741823);
}
__native_OptimizeFunctionOnNextCall(foo);
foo();
