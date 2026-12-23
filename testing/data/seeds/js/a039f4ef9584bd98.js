var x = 1;
function foo(object) {
  with(object) {
    x;
  }
  return 100;
}

assertEquals(100,foo("str"));
