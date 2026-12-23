for (var i = 0x8040; i <= 0xfffe; i++) {
  var c = String.fromCharCode(i);
  var c2 = String.fromCharCode(i + 1);
  var re = new RegExp("[" + c + "-" + c2 + "]", "i");
  assertTrue(re.test(c), i);
}
