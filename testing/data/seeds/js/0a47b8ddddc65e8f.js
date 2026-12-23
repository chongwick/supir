function foo() {
  let x = 2147483648;
  do {
    let y = 1;
    y++;
    x + y;
    x = Math;
  } while (x < 6)
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
