function C(a, b, c, d) {
  this.a = a;
  this.b = b;
  this.c = c;
  this.d = d;
}

function construct(arr) {
  return new C(...arr);
}

__native_PrepareFunctionForOptimization(construct);
let o1 = construct([17, 3.5, {}]);
__native_OptimizeFunctionOnNextCall(construct);
assertEquals(o1, construct([17, 3.5, {}]));
assertOptimized(construct);
