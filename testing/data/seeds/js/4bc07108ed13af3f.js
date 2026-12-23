class Class {}
const obj_with_hasInstance = {}
obj_with_hasInstance[Symbol.hasInstance] = Class;

function foo(x) {
  x instanceof obj_with_hasInstance;
}

__native_PrepareFunctionForOptimization(foo);
try { foo(); } catch {}
__native_OptimizeMaglevOnNextCall(foo);
try { foo(); } catch {}
