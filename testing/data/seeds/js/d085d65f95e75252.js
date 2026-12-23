class C extends Object { constructor() { super(); } }
function opt_me() {
  return Reflect.construct(C, [], WeakMap);
}

__native_PrepareFunctionForOptimization(C.prototype.constructor);
opt_me();
__native_OptimizeMaglevOnNextCall(C.prototype.constructor);
let obj = opt_me();

assertThrows(() => obj.set({}, 123), TypeError);
