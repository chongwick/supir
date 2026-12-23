var f = (a, b, ...c) => {
  print(a);
  print(b);
  print(c);
  assertEquals(6, a);
  assertEquals(5, b);
  assertEquals([4, 3, 2, 1], c);
};

function g() {
  f(6, 5, 4, 3, 2, 1);
};

__native_PrepareFunctionForOptimization(g);
g();
g();
g();

__native_OptimizeFunctionOnNextCall(g);
g();
