function foo(arr) {
  gc();
  eval(arr);
};
__native_PrepareFunctionForOptimization(foo);
try {
  foo("tag`Hello${tag}`");
} catch (e) {}

__native_OptimizeFunctionOnNextCall(foo);

try {
  foo("tag.prop`${tag}`");
} catch (e) {}
