a = {
  f: function() { this.y = 3; }
};
b = {
  f: function() { this.y = 4; }
};

function x(z) {
  return z.f();
}

__native_PrepareFunctionForOptimization(x);

x(a);
x(b);
x(a);
x(b);
x(a);
x(b);

__native_OptimizeFunctionOnNextCall(x)

x(a);
x(b);
