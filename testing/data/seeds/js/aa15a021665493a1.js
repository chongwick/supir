function format(a) {
  if (a) {
    return "X"+true+"Y";
  } else {
    return "X"+false+"Y";
  }
}

for (var i = 0; i < 1000; i++) {
  assertEquals("XtrueY", format(true));
  assertEquals("XfalseY", format(false));
}
