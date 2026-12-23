var filler = "//" + new Array(1024).join('x');

var scope = { x:23 };

with(scope) {
  eval(
    "scope.f = (function outer() {" +
    "  function inner() {" +
    "    return x;" +
    "  }" +
    "  return inner;" +
    "})();" +
    filler
  );
};

assertSame(23, scope.f());
