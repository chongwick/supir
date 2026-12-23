function bar() {
  throw 0;
}
__native_NeverOptimizeFunction(bar);

async function foo() {
  for (let i = 0; i < 2; i++) {
    try {
      bar(i);
    } catch {
      [i];
      while (i > 10) {
        await 0;
      }
    }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeMaglevOnNextCall(foo);
foo();
