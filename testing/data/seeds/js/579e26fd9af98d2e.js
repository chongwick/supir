var a = [];
for (var i = -20; i < 0; ++i) {
  a[i] = 0;
}

function g() {
    [].push.apply(a, arguments);
}

function f() {
  g();
}

__native_PrepareFunctionForOptimization(f);
g();
g();
__native_OptimizeFunctionOnNextCall(f);
f();
