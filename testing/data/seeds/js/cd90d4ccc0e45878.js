function foo() {}
for (let i = 0; i < 10000; ++i) {
  foo = foo.bind();
}

function main() {
  foo();
  foo();
}

__native_PrepareFunctionForOptimization(main);
main();
__native_OptimizeFunctionOnNextCall(main);
main();
