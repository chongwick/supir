function foo( ...__v_21) {
  for (let __v_22 = 0; __v_22 < 1000; __v_22++) {
    if (__v_22 === 999) {
      __native_OptimizeOsr();
    }
    __v_21.map(foo);
    __v_21.map(foo);
  }
}

__native_PrepareFunctionForOptimization(foo);
foo();
