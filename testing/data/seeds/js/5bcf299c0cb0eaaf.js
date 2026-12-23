function foo() {
  function f() {}
  for (let j = 0; j < 5; j++) {
    let uninitialized;
    const a = [uninitialized][0];
    f["!"] = a;
    Array(a);
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
assertUnoptimized(foo);
