var e = 0;
try {
  throw e + 1;
} catch(e) {
  try {
    throw e + 1;
  } catch (e) {
    assertEquals(2, e);
  }
  assertEquals(1, e);
}
assertEquals(0, e);
