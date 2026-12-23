(function() {
  var s = "f";

  // 2^18 length, enough to ensure an array (of pointers) bigger than 500KB.
  for (var i = 0; i < 18; i++) {
    s += s;
  }

  var ss = [...s];
})();
