function g() {
  arguments.length;
}

var global = "";

function f() {
  global.dummy = this;
  g({});
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
