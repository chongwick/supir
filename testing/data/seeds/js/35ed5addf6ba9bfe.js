function foo() {
  for (let i = 0; i < 5; i++) {
    const o = {};
    function inner_fun() { }
    const o_alias = [inner_fun, o][1];
    for (let j = 0; j < 5; j++) { }
    "p".slice(o_alias);
        __native_OptimizeOsr();
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
