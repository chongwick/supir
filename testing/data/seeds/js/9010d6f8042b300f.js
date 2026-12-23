var x = 0;
var y = 0;

var thenable = { then: function(f) { x++; f(); } };

for (var i = 0; i < 3; ++i) {
  Promise.resolve(thenable).then(function() { x++; y++; });
}
assertEquals(0, x);

(function check() {
  Promise.resolve().then(function() {
    // Delay check until all handlers have run.
    if (y < 3) check(); else assertEquals(6, x);
  }).catch(function(e) { __native_AbortJS("FAILURE: " + e) });
})();
