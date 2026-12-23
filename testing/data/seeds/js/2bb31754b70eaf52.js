function Foo() {
  for (let i = 0; i < 5; i++) {
    __native_OptimizeOsr();
    const arr = [0.55, 1.55, 2.55, 3.55];
    arr[4000] -= i;
  }
}

__native_PrepareFunctionForOptimization(Foo);
new Foo();
