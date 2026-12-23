let byte_view = new Uint8Array(8);
for(let i = 0; i < 8; ++i) byte_view[i] = i;

function bar() {
  return [undefined, byte_view[6]];
}

function foo() {
  return bar()[1];
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(6, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(6, foo());
