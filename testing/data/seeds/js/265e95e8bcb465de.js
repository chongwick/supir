function f1(x) {
  return x % 45 - x / 17.5 + x * 19.55 * x * 3 + x * 2 + x * 5 + 10.25;
}
function f2(x) {
  return f1(f1(f1(f1(x)))) * f1(x) + f1(x);
}
function f3(x) {
  return f2(f2(f2(f2(x)))) / f2(x) + f2(x);
}
function f4(x) {
  return f3(f3(f3(f3(x)))) / f3(x) + f3(x);
}
function f5(x) {
  return f4(f4(f4(f4(x)))) / f4(x) + f4(x);
}
function f6(x) {
  return f5(f5(f5(f5(x)))) / f5(x) + f5(x);
}
function f7(x) {
  return f6(f6(f6(f6(x)))) / f6(x) + f6(x);
}
function f8(x) {
  return f7(f7(f7(f7(x)))) / f7(x) + f7(x);
}


__native_PrepareFunctionForOptimization(f1);
__native_PrepareFunctionForOptimization(f2);
__native_PrepareFunctionForOptimization(f3);
__native_PrepareFunctionForOptimization(f4);
__native_PrepareFunctionForOptimization(f5);
__native_PrepareFunctionForOptimization(f6);
__native_PrepareFunctionForOptimization(f7);
__native_PrepareFunctionForOptimization(f8);
f8(4.5);
f8(4.5);

__native_OptimizeFunctionOnNextCall(f8);
f8(4.5);
