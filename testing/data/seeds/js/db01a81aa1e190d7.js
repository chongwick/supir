function f() {
  function asmModule() {
    'use asm';
    function x(v) {
      v = v | 0;
    }
    return x;
  }
  const asm = asmModule();
  asm();
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
