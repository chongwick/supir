(function() {
  var source = "[]"
  for (var i = 0; i < 300; i++) {
    source += ".concat([";
    for (var j = 0; j < 1000; j++) {
      source += "0,";
    }
    source += "0])"
  }
  eval(source);
})();
