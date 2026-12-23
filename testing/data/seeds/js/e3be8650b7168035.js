let empty;
empty = function () {
};
__native_PrepareFunctionForOptimization(empty);
function __wrapTC(f) {
  return f();
}
__native_PrepareFunctionForOptimization(__wrapTC);
function __f_33() {
  const __v_47 = __wrapTC(() => false);
  let __v_48;
  try {
    __v_48 = __v_47(); // Will throw
    empty();
  } catch (e) {}
  const __v_50 = __wrapTC(() => Array());
  return Array(-__v_50.unshift(false), __v_48);
}
__native_PrepareFunctionForOptimization(__f_33);

function __f_13() {
  return __f_33();
}
__native_PrepareFunctionForOptimization(__f_13);
__f_13();
__native_OptimizeFunctionOnNextCall(__f_13);
__f_13();
