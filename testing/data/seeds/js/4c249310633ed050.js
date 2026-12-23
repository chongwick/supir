function f(a) {
  return 'bad value: ' + a;
}
__native_PrepareFunctionForOptimization(f);

function g() {
  try {
    f(new String('foo'));
    throw 'lol';
  } catch (e) { }
}
__native_PrepareFunctionForOptimization(g);

g();
g();

__native_OptimizeFunctionOnNextCall(g);

g();
