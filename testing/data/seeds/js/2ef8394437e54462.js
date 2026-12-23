const ta = new Uint32Array();
async function foo(a, b) {
  Object.defineProperty(a, 98, { value: 0 });
  ({'buffer':b, 'length':b,} = ta);
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo(Int8Array);
__native_OptimizeMaglevOnNextCall(foo);
foo(Int8Array);
__native_DeoptimizeFunction(foo);
