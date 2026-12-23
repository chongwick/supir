let count = 0;

async function baz() { count++; }
__native_NeverOptimizeFunction(baz);

async function bar() {
  await baz();
  await baz();
}

async function foo() {
  await bar();
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo().then(function() {
  assertEquals(2, count);
  count = 0;
      __native_OptimizeFunctionOnNextCall(foo)
  return foo()
}).then(() => assertEquals(2, count));
