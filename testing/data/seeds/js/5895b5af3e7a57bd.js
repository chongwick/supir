let holey_smi = [1, , 2];
const startsWith = String.prototype.startsWith;

function id(a) { return a; }
__native_PrepareFunctionForOptimization(id);
__native_DisableEagerInlining(id);

function foo(arr, b) {
  let x = arr[0];
  let u = x | id(0);
  let y = id(x);
  if (b) {
    startsWith.call(y, "a");
    return u + 0.5;
  }
  return u;
}
__native_PrepareFunctionForOptimization(foo);
foo(holey_smi, true);
foo(holey_smi, false);
__native_OptimizeMaglevOnNextCall(foo);
foo(holey_smi, false);
