function executeCode(code) {
  if (typeof code === 'function') return code();
};
assertThrows = function assertThrows(code) {
  try {
    executeCode(code);
  } catch (e) {
  }
};
function __f_9() {
  Reflect.construct();
  Reflect.construct(23, arguments);
  Reflect.construct(23, arguments);
}
function __f_10() {
  return new __f_9();
}
__native_PrepareFunctionForOptimization(__f_10);
assertThrows(__f_10);
__native_OptimizeFunctionOnNextCall(__f_10);
assertThrows(__f_10);
