function foo(a, b) {
  return a % b;
}
__native_PrepareFunctionForOptimization(foo);

const left = 261387672286309216;
const right = 936873377370284;

const result = foo(left, right);
assertEquals(936873377370264, result);

__native_OptimizeFunctionOnNextCall(foo);

const resultOpt = foo(left, right);
assertEquals(936873377370264, resultOpt);
