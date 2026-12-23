function f(i) {
  a:{
    b: {
      c: {
        if (i < 100) {
          break c;
        } else {
          break b;
        }
        i = 3;
      }
      i = 4;
      break a;
    }
    i = 5;
  }
  return i;
}


__native_PrepareFunctionForOptimization(f);
assertEquals(f(1), 4);

__native_OptimizeMaglevOnNextCall(f);
assertEquals(f(1), 4);
