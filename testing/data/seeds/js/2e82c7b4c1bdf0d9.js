function opt() {
  try {
    Object.seal({});
  } finally {
    try {
      // Carefully crafted by clusterfuzz to alias the temporary object literal
      // register with the below dead try block's context register.
      ({toString() {}})
          .

          apply(-1)
          .x();
    } finally {
      if (2.2) {
        return;
      }
      // This code should be dead.
      try {
        Reflect.construct;
      } finally {
      }
    }
  }
};
__native_PrepareFunctionForOptimization(opt);
opt();
__native_OptimizeFunctionOnNextCall(opt);
opt();
