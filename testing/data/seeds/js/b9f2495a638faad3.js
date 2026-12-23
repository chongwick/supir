let o = { x: 42 };

function foo(x, y) {
  let d = x + 0.5;
  let c = (y & 1) < 2;
  let p = x;
  let acc = 0.5;
  for (let i = 0; i < 1; i++) {
    acc += p;
    if (!c) p = d;
  }
  let q = c ? p : "a";
  let z = c ? 0 : 1;
  let r = acc + (q + z);
  o.x = x;
  return r;
}

__native_PrepareFunctionForOptimization(foo);
foo(0, 0);

__native_OptimizeFunctionOnNextCall(foo);
foo(__native_AllocateHeapNumber(), 0);
__native_HeapObjectVerify(o);
