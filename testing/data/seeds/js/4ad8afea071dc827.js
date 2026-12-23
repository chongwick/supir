var x = 0;
try {
  Function("}), x = this, (function() {");
} catch(e) {
  print("Caught " + e);
}
assertTrue(x === 0);
