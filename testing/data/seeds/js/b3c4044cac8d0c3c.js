async function foo() {
  for (let i = 0; i < 5; i++) {
    try {
      Realm.navigate(i);
    } catch (e) {
      [i];
    }
    while (i > 4) {
      await 42;
    }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
