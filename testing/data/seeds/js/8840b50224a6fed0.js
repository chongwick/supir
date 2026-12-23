var i = 100000;
var a = new Array(i);
for (var j = 0; j < i; j++) {
  a[j] = 0.5;
}

assertTrue(__native_HasDoubleElements(a));

// Store some smis into it.
for (var j = 0; j < 10; j++) {
  assertEquals(j, a[j] = j);
}

// Store some heap numbers into it.
for (var j = 0; j < 10; j++) {
  var v = j + 0.5;
  assertEquals(v, a[j] = v);
}
