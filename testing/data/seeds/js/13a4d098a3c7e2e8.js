const ta = new Int32Array();
const hn = __native_AllocateHeapNumber();
const smi_obj = { y: 1 };
function get_42() { return 42; }
const target_str = "hello_" + get_42();

function bar(s, run) {
  if (run) return s === target_str;
}
__native_PrepareFunctionForOptimization(bar);
bar("other", true);

function foo(cond, y, run) {
  let x = cond ? hn : undefined;
  ta[x];
  let c = (y & 1) < 2;
  let a = x ^ (c ? 0 : 1);
  smi_obj.y = a;
  return bar(c ? a : "str", run);
}

__native_PrepareFunctionForOptimization(foo);
foo(true, 0, false);

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(false, foo(true, 0, true));
