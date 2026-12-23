var counter = 0;
var val = {
  valueOf: function () {
    counter++;
    return "foo";
  }
};

var o = {a_foo:42};
assertEquals(42, o["a_" + val]);
assertEquals(1, counter);
