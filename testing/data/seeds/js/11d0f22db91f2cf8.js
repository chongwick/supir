function f(x) {
  switch (x) {
    case "foo": return 87;
    case "bar": return 42;
  }
  return 99;
}

__native_PrepareFunctionForOptimization(f);
for (var i = 0; i < 5; i++) f("foo");
__native_OptimizeFunctionOnNextCall(f);
f("foo");
assertEquals(42, f("bar"));
