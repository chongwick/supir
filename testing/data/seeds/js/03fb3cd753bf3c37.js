let ta = new Int8Array();
let o = { x: 42 };

function foo(x) {
  ta[x];
  let y = (0 + x == x) ? (0 + x) : "a";
  y | 0;
  o.x = x;
}

__native_PrepareFunctionForOptimization(foo);
foo(0);

__native_OptimizeFunctionOnNextCall(foo);
foo(__native_AllocateHeapNumber());
__native_HeapObjectVerify(o);
