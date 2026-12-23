const ta = new Int32Array(0);
const hn = __native_AllocateHeapNumber();
const smi_obj = { y: 1 };

function bar(s, run) {
  if (run) return s.length;
  return 0;
}
__native_PrepareFunctionForOptimization(bar);
bar("str", true);

function foo(cond, y, run) {
  let x = cond ? hn : undefined;
  let res = 0;
  if (cond) {
    res = ta[x];
    let c = (y & 1) < 2;
    let zero = c ? 0 : 1;
    let a = x ^ zero;
    smi_obj.y = a;
    let p = c ? a : "str";
    res = bar(p, run);
  }
  return res;
}

__native_PrepareFunctionForOptimization(foo);
foo(false, 0, false);
foo(true, 0, false);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo(true, 0, true));
