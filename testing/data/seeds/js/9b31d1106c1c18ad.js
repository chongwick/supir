function main() {
  var v0 = [function f4() {}];
  var err = new Error();
  err.stack;
  try {
    v0();
  } catch (e) {
    print(e);
    e.stack;
  }
}

Error.prepareStackTrace = function(v1, v2) {
  gc();
};

__native_PrepareFunctionForOptimization(main);
main();
__native_OptimizeMaglevOnNextCall(main);
main();
