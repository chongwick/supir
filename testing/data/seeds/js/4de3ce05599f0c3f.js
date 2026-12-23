function bar(a) {
  a.push();
}

function foo() {
  const n = -51978;
  const a = Array(n ** n);
  bar(a);
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
