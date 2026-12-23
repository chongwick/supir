function f1() {
  var x = 5;
  function g() {
    try {
      throw '';
    } catch (e) {
      eval('var x = 3;');
    }
    try {
      throw '';
    } catch (e) {
      return x;
    }
  }
  return g();
}


function f2() {
  var x = 5;
  function g() {
    with ({e:42}) {
      eval('var x = 3;');
    }
    with ({e:42}) {
      return x;
    }
  }
  return g();
}


assertEquals(3, f1());
assertEquals(3, f2());
