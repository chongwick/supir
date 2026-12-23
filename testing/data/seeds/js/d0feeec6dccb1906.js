function literal() {
  return [1.1, , 3.3];
}
__native_PrepareFunctionForOptimization(literal);
literal();
__native_OptimizeMaglevOnNextCall(literal);
assertEquals([1.1, , 3.3], literal());
__native_OptimizeFunctionOnNextCall(literal);
assertEquals([1.1, , 3.3], literal());

// The store gives the allocation site double feedback, except in single
// generation builds, which have no allocation site tracking.
function arrayN(store) {
  const a = new Array(3);
  if (store) a[0] = 1.1;
  return a;
}
__native_PrepareFunctionForOptimization(arrayN);
arrayN(true);
__native_OptimizeMaglevOnNextCall(arrayN);
assertEquals(new Array(3), arrayN(false));
__native_OptimizeFunctionOnNextCall(arrayN);
assertEquals(new Array(3), arrayN(false));

// Growing within capacity exposes the preallocated slack.
function slack(store) {
  const a = new Array();
  if (store) a[0] = 1.1;
  a.length = 3;
  return a;
}
__native_PrepareFunctionForOptimization(slack);
slack(true);
__native_OptimizeMaglevOnNextCall(slack);
assertEquals(new Array(3), slack(false));
__native_OptimizeFunctionOnNextCall(slack);
assertEquals(new Array(3), slack(false));

function withUndefined() {
  return new Array(1.1, undefined, 3.3);
}
__native_PrepareFunctionForOptimization(withUndefined);
withUndefined();
__native_OptimizeMaglevOnNextCall(withUndefined);
assertEquals([1.1, undefined, 3.3], withUndefined());
__native_OptimizeFunctionOnNextCall(withUndefined);
assertEquals([1.1, undefined, 3.3], withUndefined());

// A loaded hole reads as undefined and must be stored as undefined.
const holey = [1.1, , 3.3];
function withLoadedHole() {
  return new Array(1.1, holey[1], 3.3);
}
__native_PrepareFunctionForOptimization(withLoadedHole);
withLoadedHole();
__native_OptimizeMaglevOnNextCall(withLoadedHole);
assertEquals([1.1, undefined, 3.3], withLoadedHole());
__native_OptimizeFunctionOnNextCall(withLoadedHole);
assertEquals([1.1, undefined, 3.3], withLoadedHole());

// `a` and `b` only live in the deopt frame, so their allocations are elided
// and the deoptimizer rematerializes them when the unseen return deopts.
function rematerialize(deopt) {
  const a = [1.1, , 3.3];
  const b = new Array(1.1, undefined, 3.3);
  if (deopt) return [a, b];
  return 0;
}
__native_PrepareFunctionForOptimization(rematerialize);
rematerialize(false);
__native_OptimizeMaglevOnNextCall(rematerialize);
assertEquals([[1.1, , 3.3], [1.1, undefined, 3.3]], rematerialize(true));
// Forget the return, so that Turbolev compiles it as unseen too.
__native_ClearFunctionFeedback(rematerialize);
__native_PrepareFunctionForOptimization(rematerialize);
rematerialize(false);
__native_OptimizeFunctionOnNextCall(rematerialize);
assertEquals([[1.1, , 3.3], [1.1, undefined, 3.3]], rematerialize(true));
