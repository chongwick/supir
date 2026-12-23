function f() {
  return new Error().stack;
}

function g(x) {
  return f();
};
__native_PrepareFunctionForOptimization(g);
g();
g();
__native_OptimizeFunctionOnNextCall(g);
print(g());
assertTrue(/g \(.*?\.js:15:10\)/.test(g()));
