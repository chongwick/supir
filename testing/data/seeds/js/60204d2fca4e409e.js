let deopt = false;
let o = new Proxy(function() {}, {
  construct(target,args) {
    if (deopt) __native_DeoptimizeFunction(X);
    return new target(...args)}
});
class X extends o {
  constructor() { super(); }
}

__native_PrepareFunctionForOptimization(X);
let val = new X;
assertEquals(val, new X);
__native_OptimizeFunctionOnNextCall(X);
assertEquals(val, new X);
assertOptimized(X);

deopt = true;
assertEquals(val, new X);
assertUnoptimized(X);
