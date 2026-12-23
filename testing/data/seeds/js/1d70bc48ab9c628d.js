const kHeap77 = __native_AllocateHeapNumberWithValue(77);
const a = {f: 1};
a.f = 's';
const b = {p: 0, f: 's', h: 's'};
b.f = {};
b.h = {};

function nop() {
  let s = 1;
  s = (s + 1) ^ (s + 2) ^ (s + 3) ^ (s + 4) ^ (s + 5) ^ (s + 6) ^ (s + 7);
  return f;
}

function f(o, n, doRead) {
  let x = n | 0x40000000;
  let w = 0;
  for (let i = 0;; i++) {
    o.f = x;
    if (i >= n) break;
    w ^= x;
    x = i === 0 ? (b.h = x ^ 2) : kHeap77;
  }
  if (doRead) {
    nop();
    b.h = o.f;
  }
  return w ^ x;
}

__native_PrepareFunctionForOptimization(nop);
__native_PrepareFunctionForOptimization(f);
f(a, 0, false);
f(b, 2, true);

__native_OptimizeFunctionOnNextCall(f);
f(b, 2, true);
__native_HeapObjectVerify(b);
assertEquals(__native_IsSmi(b.f), __native_IsSmi(b.h));
assertEquals(77, b.h);
