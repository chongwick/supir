class C {
  static m() {
    delete super.x;
  }
}

Object.setPrototypeOf(C, null);

assert.throws(ReferenceError, () => {
  C.m();
});
