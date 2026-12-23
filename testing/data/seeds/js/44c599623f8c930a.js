var filler = "//" + new Array(('@')).join('x');

// Test strict eval in global context.
eval(
  "'use strict';" +
  "var x = 23;" +
  "var f = function bozo1() {" +
  "  return x;" +
  "};" +
  "f;" +
  filler
)();
