for (var i = 0x80; i <= 0x803f; i++) {
  var c = String.fromCharCode(i);
  var c2 = String.fromCharCode(i + 1);
  var re = new RegExp("[" + c + "-" + c2 + "]", "i");
  assertTrue(re.test(c), i);
}
