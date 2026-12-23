function foo() {
      var a = { x: 2 };
      var confused = 0;
      confused += (a.x < 6);
      confused = (confused-1)
      return confused
}

__native_PrepareFunctionForOptimization(foo);
print(foo());
print(foo());
__native_OptimizeFunctionOnNextCall(foo);
print(foo());
