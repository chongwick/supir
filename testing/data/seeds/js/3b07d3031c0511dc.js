var f = (( {a: b} = {
    a() {
      return b;
    }
}) => b)()();

// b should get assigned to the inner function a, which then ends up returning
// itself.
assertEquals(f, f());
