function __f_7() {
  try {
    return Array.prototype.at;
  } catch (e) {}
}
function __f_8(__v_27) {
    __v_27[0];
  return __f_7().call(__v_27, -6);
}
try {
} catch (e) {}
  __native_PrepareFunctionForOptimization(__f_8);
  __f_8([]);
  __native_OptimizeFunctionOnNextCall(__f_8);
  __f_8([]);
