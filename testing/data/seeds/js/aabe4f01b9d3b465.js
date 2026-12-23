var valueof_calls = 0;

var v = {
  toString: function() {
    var z = w++;
  }
};
var w = {
  valueOf: function() {
    valueof_calls++;
  }
};
var x = { [v]: 'B' };
assertTrue(valueof_calls == 1);
