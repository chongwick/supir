let counter = 0;
let mismatch = 0;

function inc() {
  counter = counter + 1;
}

while (counter < 10) {
  function foo() {
    var snapshot = counter;
    for (var i = 0; i < 2; ++i) {
      for (var j = 1; j < 3; ++j) {
        inc();
        if (snapshot + j != counter) {
          mismatch = counter;
        }
      }
      snapshot = counter;
    }
  }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
}

assertEquals(0, mismatch);
