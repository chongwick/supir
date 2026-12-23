class Base {
  constructor() {
  }
}
class Class extends Base {
  constructor() {
    try {
      // Super initialises the "this" pointer.
      super();
      throw new Error();
    } catch (e) {
      // Access to "this" should be valid.
      assertNotNull(this);
    }
  }
};
__native_PrepareFunctionForOptimization(Class);
new Class();
new Class();
__native_OptimizeMaglevOnNextCall(Class);
new Class();
