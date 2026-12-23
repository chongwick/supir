function g(v) {
  return v.constructor;
}

g({});
g({});

function f() {
  var i = 0;
  do {
    i = i + 1;
    g(i);
  } while (i < 1);
};
__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f();
