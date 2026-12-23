function bar(a1, a2) {
  a1 = a1 | 0;
  const v9 = a2 | 8;
  const v10 = {};
  function f11() {
    for (let i13 = 0; v9;) {
    }
    return v10;
  }
  return 0;
}

function foo(a17, a18) {
  let v19 = 0;
  for (let i = 0; i < 5; i++) {
    v19 = bar() & a18;
  }
  return v19 | 0;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
