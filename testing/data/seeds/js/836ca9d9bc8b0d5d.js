const f = () => {};

function nop() { }
function do_nop() { nop(); }

function foo() {
  eval();
  for (var i = 0; i <= 2; i++) {
    do_nop();
    if (f != null && typeof f == "object") Object.defineProperty();
    __native_OptimizeOsr();
  }
}

__native_PrepareFunctionForOptimization(nop);
__native_PrepareFunctionForOptimization(do_nop);
__native_PrepareFunctionForOptimization(foo);
foo();
