function bar() {
  throw {};
}

function foo() {
  bar();
};
__native_PrepareFunctionForOptimization(foo);
for (var i = 0; i < 5; ++i) {
  try {
    foo();
  } catch (e) {
  }
}
__native_OptimizeFunctionOnNextCall(foo);
try {
  foo();
} catch (e) {
}
