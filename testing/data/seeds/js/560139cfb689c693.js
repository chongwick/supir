function mysqrt(x) {
  return Math.sqrt(x);
}

__native_PrepareFunctionForOptimization(mysqrt);
assertEquals(3, mysqrt(9));
__native_OptimizeFunctionOnNextCall(mysqrt);
assertEquals(3, mysqrt(9));
assertOptimized(mysqrt);

let o = {
  valueOf: function() {
    __native_DeoptimizeFunction(mysqrt);
    return 16;
  }
};

assertEquals(4, mysqrt(o));
assertUnoptimized(mysqrt);
assertEquals(4, mysqrt(o));
