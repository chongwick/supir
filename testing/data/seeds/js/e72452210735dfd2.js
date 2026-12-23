function foo(index) {
  return text.charAt(index);
}

var text = "hi there";
foo(0);
foo(0);
foo(100);     // Accumulate feedback that index is out of bounds.
text = false;

// This line ASSERTS in debug without fix.
assertThrows(function () { foo(); }, TypeError);
