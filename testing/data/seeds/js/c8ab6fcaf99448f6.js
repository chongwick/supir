function func() {
  function foo() {}
  return foo;
}

function bar(foo) {
  __native_DisassembleFunction(foo);
  foo();
  __native_PrepareFunctionForOptimization(foo);
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
}

bar(func());
bar(func());
bar(func());
