const obj = {
  func() {
    const arrow = () => {
      let caught = false;
      try {
        return super.length;
      } catch (e) {
        caught = true;
      }
      return caught;
    };
    __native_PrepareFunctionForOptimization(arrow);
    __native_OptimizeFunctionOnNextCall(arrow);
    return arrow();
  }
};

const ta = new Uint8Array();
obj.__proto__ = ta;
assertTrue(obj.func());
assertTrue(obj.func());
