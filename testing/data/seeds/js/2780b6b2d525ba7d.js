let u;
let a = [4.2,,];
let e = new Error();

function foo() {
  u = undefined;
  if (a[1] !== u) {
    throw e;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
