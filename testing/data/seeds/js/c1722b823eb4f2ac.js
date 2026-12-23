function foo(a) {
  this.a = a;
  // Note that any call would do, it doesn't need to be %MaxSmi()
  this.x = this.a + __native_MaxSmi();
}

function g(x) {
  new foo(2);

  if (x) {
    for (var i = 0.1; i < 1.1; i++) {
      new foo(i);
    }
  }
}

__native_PrepareFunctionForOptimization(g);
g(false);
g(false);
__native_OptimizeFunctionOnNextCall(g);
g(true);
