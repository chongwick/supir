function foo() {
  let o = {
    [Symbol.iterator]: 4.2,
  };
  try {
    for (let x of o) throw new Error();
  } catch (e) {}
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
