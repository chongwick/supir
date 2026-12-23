({a: 2**30});

function foo() {
  return foo.arguments[0];
}

function main() {
  foo({a: 42});
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(main);
main();
main();
__native_OptimizeFunctionOnNextCall(main);
main();
