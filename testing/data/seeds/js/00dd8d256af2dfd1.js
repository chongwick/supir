for (let i = 0; i < 2; i++) {
  new String().valueOf = Symbol;
}

function foo() {
  Promise.resolve("");
};
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
