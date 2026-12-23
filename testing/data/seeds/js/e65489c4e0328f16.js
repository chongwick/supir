const x = {a: 4.2};

function foo() {
  const z = {a: [], b: NaN};
  function bar(arg) {
    const y = {a: 42};
    y.a = 42;
    arg.a = NaN;
    for (let i = 0; i < 10; i++) {
      [].toLocaleString();
    }
  }
  const obj = {e: {}};
  bar(obj);
  bar(obj);
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
