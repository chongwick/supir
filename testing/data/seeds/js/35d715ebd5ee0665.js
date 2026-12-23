function foo() {
  for (let v0 = 0; v0 < 10; v0++) {
    function f1(a2) {
        return a2.length;
    }
    f1(f1("0"));
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
