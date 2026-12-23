if (1 & true) { }

try {
  throw "error";
} catch (e) {
  assertEquals("error", e);
}
