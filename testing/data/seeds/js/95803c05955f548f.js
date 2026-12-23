let ta = new Int8Array();
let o = { x: "a" };

function store(x, w, b) {
  if (b) {
    o.x = x;
    o.x = w;
  }
}

function foo(x, b) {
  ta[x];
  store(x, 0 + x, b);
}

__native_PrepareFunctionForOptimization(store);
__native_PrepareFunctionForOptimization(foo);

store("a", "a", true);
foo(0, false);

__native_OptimizeFunctionOnNextCall(foo);
foo(__native_AllocateHeapNumber(), true);
__native_HeapObjectVerify(o);
