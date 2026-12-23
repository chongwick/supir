function foo() {
  try {
    foo();
  } catch (e) {
    new ShadowRealm();
  }
}
foo();
