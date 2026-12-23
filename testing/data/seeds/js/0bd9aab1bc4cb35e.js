Object.defineProperty(Uint8Array.prototype, 'length', { get: undefined });
function foo() {
  let v = new Uint8Array();
  return v.length;
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
