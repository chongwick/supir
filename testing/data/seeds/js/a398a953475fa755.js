let ta = new Int8Array();
let o = { x: 42 };
let any_obj = { f: null };

function foo(x) {
  ta[x];
  let y = 0 + x;
  any_obj.f = y;
  o.x = y;
  o.x = x;
}

__native_PrepareFunctionForOptimization(foo);
foo(0);

__native_OptimizeFunctionOnNextCall(foo);
foo(__native_AllocateHeapNumber());
__native_HeapObjectVerify(o);
