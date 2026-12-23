var s = "";
for (var i = 0; i < 65535; i++) {
  s += ("var a" + i + ";");
}

(function() { eval(s); })();
gc();
