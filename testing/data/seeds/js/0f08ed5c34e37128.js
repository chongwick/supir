let ta = new Int8Array();
let o = { x: 42 };

function foo(x) {
  ta[x];
  let p = ((x & 1) < 2) ? (0 + x) : 1;
  +p;
  o.x = x;
  return p | 1;
}

__native_PrepareFunctionForOptimization(foo);
foo(0);

__native_OptimizeFunctionOnNextCall(foo);
foo(__native_AllocateHeapNumber());
__native_HeapObjectVerify(o);
