let o = { x : "abc" };
o.x = [];

function foo(c) {
  let phi = c ? 0x7fffffff : 42;
  if (c) {
    // HeapObject store.
    o.x = phi;
  } else {
    // Int32 use.
    phi + 1;
  }
}

__native_PrepareFunctionForOptimization(foo);
foo(false);
foo(true);

__native_OptimizeFunctionOnNextCall(foo);
foo(false);

o.x = "abc";
foo(true);
assertEquals(0x7fffffff, o.x);
