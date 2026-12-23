function foo() {
  return slot;
}

__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
try { foo(); } catch {}

let slot = 1;
function bar(arg) {
  slot = eval("~(" + arg + " - 0.01)");
}
bar(0x80000000 + 0.12345);
assertEquals(2147483647, foo());
