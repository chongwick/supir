var caught = false;
try {
  parseInt() = 0;
} catch(e) {
  caught = true;
}
assertTrue(caught);
