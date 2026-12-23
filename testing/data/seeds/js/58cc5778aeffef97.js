var x = Object.getOwnPropertyDescriptor({get x() {}}, 'x').get;
function f(o, b) {
  if (b) {
    return o instanceof x;
  }
};
__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f();

function g() {
  return new x();
};
__native_PrepareFunctionForOptimization(g);
__native_OptimizeFunctionOnNextCall(g);
assertThrows(() => g());
