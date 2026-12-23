function foo(a) {
  var b = 2;
  return function bar() { return a + b; };
}

foo()();
