function* foo() {
  __v_1 = foo.x;   // GetNamedProperty
  for (;;) {
    try {
      yield;
      try {
        __v_0 == "object";
        __v_1[__getRandomProperty()]();
      } catch(e) {
        print();
      }
    } catch(e) {
      "Caught: " + e;
    }
    break;
  }
};

__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo();
