function f() {
  var end = 1073741823;  // 2^30 - 1
  var start = end - 100000;  // Run long enough to trigger OSR.
  for (var i = start; i <= end; ++i) {
    assertTrue(i >= start);  // No overflow allowed!
  }
}

f();
