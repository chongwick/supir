function foo() {
  try {
    (function in_foo() {
      var x = {};
      var f = foo();
      f();
      f();
    })();
  } catch (e) {}
}
foo();
foo();
