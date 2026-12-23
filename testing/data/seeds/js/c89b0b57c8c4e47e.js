function bar() {}
__native_NeverOptimizeFunction(bar);

function foo() {
  for (let i = 0; i < 5; i++) {

    for (let j = 0; j < 5; j++) {
       __native_OptimizeOsr();
    }

    for (let k = 0; k < 5;) {
      typeof k;
      k = NaN;
      bar() ?? bar;
      function inner() { }
    }
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
