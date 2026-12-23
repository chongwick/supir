{
  class C {
    x = Object.freeze(this);
  }
  // Call once to install slow handler.
  assertThrows(() => { new C(); });
  // Hit the slow handler.
  assertThrows(() => { new C(); });
}
