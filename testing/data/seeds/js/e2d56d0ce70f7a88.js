let f = () => new Uint32Array();
function foo(a) {
  let x = a + 18956.586;
  let y = f[1];
  print(y);
  f = x;
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
