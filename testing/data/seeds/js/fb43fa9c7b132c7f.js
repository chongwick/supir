__native_PrepareFunctionForOptimization(bar);
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();

let slot = 1;
function foo() {
  return slot;
}

__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo();

function bar() {
  try {
    slot = undefined;
  } catch (e) {}
}

bar();
assertEquals(undefined, foo());
