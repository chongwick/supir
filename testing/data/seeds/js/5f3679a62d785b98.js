function* foo() {
  for (let i = 0; i < 4; i++) {
    const o = { y: "abc" };
    for (let j = 0; j < 5; j++) {
      o.y = {};
    }
    if (i < 1) {
      o.y = "def";
    }
    for (let k = 0; k < 2; k++) {
      for (let c = 0; c;) {
        yield;
      }
    }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo().next();
__native_OptimizeFunctionOnNextCall(foo);
foo().next();
