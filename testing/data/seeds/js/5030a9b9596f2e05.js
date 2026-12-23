function test(val) {
  function func() {
    class Class extends func {
      static {
        super.m();
      }
      // An instance initializer between two static initializers is
      // needed to trigger the regression.
      [this] = val;
      static 1;
    }
  }
  func();
}
assertThrows(test);
