const kHeap2 = __native_AllocateHeapNumberWithValue(2);
const kHeap3 = __native_AllocateHeapNumberWithValue(3);
const obj = { t: 1 };
obj.t = "str";

function inner(a, b, run, onlyToNum, limit, m, o) {
  if (!run) return 0;
  let x = a;
  let sum = 0;
  let str = "";
  for (let i = 0;; i++) {
    for (let k = 0; k < m; k++) {}
    let n = +x;
    str = `${n}`;
    if (onlyToNum) return str.length;
    sum += x + 1;
    if (i >= limit) break;
    x = b;
  }
  o.t = x;
  return sum + str.length;
}

function outer(run, limit, m, o) {
  return inner(kHeap2, kHeap3, run, false, limit, m, o);
}

__native_PrepareFunctionForOptimization(inner);
__native_PrepareFunctionForOptimization(outer);
inner(1.5, 2.5, true, true, 0, 0, obj);
inner(1, 2, true, false, 1, 1, obj);
inner(1, 2, true, false, 1, 1, obj);
outer(false, 0, 0, obj);
outer(false, 0, 0, obj);

__native_OptimizeMaglevOnNextCall(outer);
assertEquals(4, outer(true, 0, 0, obj));
assertEquals(2, obj.t);
