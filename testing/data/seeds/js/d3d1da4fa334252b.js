var caught = false;
try {
  (new Function("return body;"))();
  assertTrue(false);
} catch (e) {
  caught = true;
  assertTrue(e instanceof ReferenceError);
}
assertTrue(caught);
