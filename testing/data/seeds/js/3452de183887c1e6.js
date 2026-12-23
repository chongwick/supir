function h() {
  g.arguments;
}

function g(x) {
  h();
}

function f() {
  g({});
};
__native_PrepareFunctionForOptimization(f);
f();
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
