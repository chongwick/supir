try {
  __native_Call(1, 0);
} catch (e) {
  assertTrue(e instanceof TypeError);
}
