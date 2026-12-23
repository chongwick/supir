let count = 0;

async function baz() { count++; }
__native_NeverOptimizeFunction(baz);

async function bar() {
  for (let j = 0; j < 42; j++) {
    if (j > 15 && j < 25) {
      await baz();
    } else if (j > 33) {
      await baz();
    }
  }
}

async function foo() {
  await bar();
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo().then(function() {
  assertEquals(17, count);
  count = 0;
      __native_OptimizeFunctionOnNextCall(foo)
  return foo()
}).then(() => assertEquals(17, count));
