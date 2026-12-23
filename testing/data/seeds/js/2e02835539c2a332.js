function foo() {
  var a, b;
  var bar = function() {
    a = b = "hello world";
  }
  bar();
  return a;
}

assertEquals("hello world", foo());
