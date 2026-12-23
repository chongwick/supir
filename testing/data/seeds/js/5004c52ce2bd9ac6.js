async function foo(f) {
  await f();
}

__native_PrepareFunctionForOptimization(foo);

foo(async function() {
  throw new Error("errrrr");
}).then(() => assertUnreachable())
    .catch((e) => assertEquals("errrrr", e.message));

__native_OptimizeFunctionOnNextCall(foo);
