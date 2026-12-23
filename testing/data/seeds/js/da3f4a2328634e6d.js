function g() {
  return g.arguments;
}

function f() {
  var result = "R:";
  for (var i = 0; i < 3; ++i) {
    if (i == 1) __native_OptimizeOsr();
    result += g([1])[0];
    result += g([2])[0];
  }
  return result;
}
__native_PrepareFunctionForOptimization(f);

assertEquals("R:121212", f());
