function Test(o) {
  var x = o;
  var y = this;
  x.gc();
  x.gc();
  return y;
}

var o = {gc:gc};
assertTrue(Test(o) === this);
