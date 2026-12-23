var val = [];
Object.defineProperty(val, "join", {
  get: function () { throw "boom"; }
});

function foo() {
  try {
    "en-US".localeCompare(val);
  } catch (e) {}
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
