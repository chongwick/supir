const o = {};

function foo() {
  for (let i = 0; i < 5; i++) {
    const x = i > 10 ? i : o;
    x.y = x;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
