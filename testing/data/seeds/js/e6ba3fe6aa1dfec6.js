const obj = {
  func(optimize) {
      const arrowFunc = () => {
        return super.length;
      };
      __native_PrepareFunctionForOptimization(arrowFunc);
      if (optimize) {
        __native_OptimizeFunctionOnNextCall(arrowFunc);
      }
      return arrowFunc();
  }
};

// Make super.length polymorphic:
// Case 1:
assertEquals(undefined, obj.func(false));

// Case 2:
const u8Arr = new Uint8Array(20);
obj.__proto__ = u8Arr;
assertThrows(() => { obj.func(false); }, TypeError);

// Optimize for Turbofan.
assertThrows(() => { obj.func(true); }, TypeError);
