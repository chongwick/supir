function bar() {}

function foo() {
  let val = 0;
  for (let i = 0; i < 1; i++) {
    1.1 >> val;
    val = 1.1;
  }
  bar(val);
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
