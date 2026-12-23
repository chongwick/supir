function* foo() {
  yield;
  new Set();
  for (let x of []) {
    for (let y of []) {
      yield;
    }
  }
}

__native_PrepareFunctionForOptimization(foo);
let gaga = foo();
gaga.next();
__native_OptimizeFunctionOnNextCall(foo);
gaga.next();
