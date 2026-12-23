function test(v) {
  return (v == null);
}
assertFalse(test(true));
assertFalse(test(true));
assertTrue(test(null));
assertTrue(test(null));
