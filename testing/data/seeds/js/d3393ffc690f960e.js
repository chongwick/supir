let kWasmI32 = 0x7f;

Object.defineProperty(globalThis, 'kExprI32Const', {});

function checkExpr(expr) {
  for (let b of expr) {
  }
}

class WasmModuleBuilder {
  addGlobal(init) {
    checkExpr(init);
  }
}

function wasmI32Const() {
  return [kExprI32Const, ...[]];
};

function foo(w) {
  w.addGlobal(wasmI32Const());
}

let w = new WasmModuleBuilder();

__native_PrepareFunctionForOptimization(checkExpr);
__native_PrepareFunctionForOptimization(wasmI32Const);
__native_PrepareFunctionForOptimization(w.addGlobal);
__native_PrepareFunctionForOptimization(foo);
foo(w);
foo(w);
__native_OptimizeMaglevOnNextCall(foo);
foo(w);
