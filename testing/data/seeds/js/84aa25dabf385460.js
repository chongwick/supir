function foo() {
  let o = { value: 1.5 };
  // {x} should be a freshly allocated HeapNumber and not alias {o.value}.
  let x = o.value;
  inc(o);
  return x;
}

function inc(o) {
  o.value++;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(foo(), 1.5);
assertEquals(foo(), 1.5);
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(foo(), 1.5);
