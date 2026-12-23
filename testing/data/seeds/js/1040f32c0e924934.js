result = Infinity;
function foo() {
  let carried = 1.1;
  let value = 4.07;
  for (let i = 0; i < 5; i++) {
    let shifted = 1.1 >> value;
    carried = value;
    value = Infinity;
  }
  result = carried;
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
assertEquals(Infinity, result);
