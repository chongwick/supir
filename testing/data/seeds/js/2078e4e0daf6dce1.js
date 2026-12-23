const entries_fn = Array.prototype.entries;

function helper() {
  let x = 1;
  x += 1; x += 1; x += 1; x += 1; x += 1;
  x += 1; x += 1; x += 1; x += 1; x += 1;
  return [1, 2];
}
function foo(cond) {
  let array = helper();
  let it1;
  if (cond) {
    it1 = entries_fn.call(array);
  }
  let it2 = entries_fn.call(array);
  return [it1, it2];
}

__native_PrepareFunctionForOptimization(helper);
__native_PrepareFunctionForOptimization(foo);
foo(true);
__native_OptimizeMaglevOnNextCall(foo);
foo(false);
