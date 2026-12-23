function add(x, y) {
  return x + y;
};
__native_PrepareFunctionForOptimization(add);
print(add({ a: 1 }, "a"));
print(add({ b: 1 }, "b"));
print(add({ c: 1 }, "c"));

__native_OptimizeFunctionOnNextCall(add);

print(add("a", 1));
