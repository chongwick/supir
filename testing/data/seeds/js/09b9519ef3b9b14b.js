var filler = "//" + new Array(1024).join('x');

// Test that the pre-parser does not crash when the expected contextual
// keyword as part if a 'for' statement is not and identifier.
try {
  eval(filler + "\nfunction f() { for (x : y) { } }");
  throw "not reached";
} catch (e) {
  if (!(e instanceof SyntaxError)) throw e;
}
