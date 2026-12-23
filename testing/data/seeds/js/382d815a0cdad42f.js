var e;
function foo() {
  for (let v0 = 0; v0 < 5; v0++) {
    __native_OptimizeOsr();
    e = v0 ** v0;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
