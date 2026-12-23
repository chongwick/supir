{
  let a = 0n;
  a = 3n;

  function TestAdd() {
    let sum = 0n;

    for (let i = 0; i < 3; ++i) {
      sum = a + sum;
    }

    return sum;
  }

  __native_PrepareFunctionForOptimization(TestAdd);
  TestAdd();
  TestAdd();
  __native_OptimizeFunctionOnNextCall(TestAdd);
  TestAdd();
  TestAdd();
}
