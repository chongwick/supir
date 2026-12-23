function f(callback) {
  [Object].forEach(callback);
};
__native_PrepareFunctionForOptimization(f);
function message_of_f() {
  try {
    f("a teapot");
  } catch (e) {
    return String(e);
  }
}

assertEquals("TypeError: string \"a teapot\" is not a function", message_of_f());
assertEquals("TypeError: string \"a teapot\" is not a function", message_of_f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals("TypeError: string \"a teapot\" is not a function", message_of_f());
