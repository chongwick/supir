function F() {
  for (var x in [1,2,3]) {
    return 42;
  }
  return 87;
}


function G() {
  for (var x in [1,2,3]) {
    try {
      return 42;
    } finally {
      // Do nothing.
    }
  }
  return 87;
}


function H() {
  for (var x in [1,2,3]) {
    try {
      return 42;
    } catch (e) {
      // Do nothing.
    }
  }
  return 87;
}


assertEquals(42, F());
assertEquals(42, G());
assertEquals(42, H());
