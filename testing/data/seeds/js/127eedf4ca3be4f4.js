function bar() {
  for (let i = 0; i < 50; i++) {
    let v8 = i | 0;
    switch (v8) {
      case 28:
        if ((i != null) &&typeof i == "object") {
          function f18() {
          return v8;
        }
      }
      v8 += 1;
      return 33;
    }
  }
}

function foo() {
  bar();
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(bar);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
