try {
  var f = eval("(function(){0 = y + y})");
  __native_OptimizeFunctionOnNextCall(f);
  f();
  assertUnreachable();
} catch(e) {
  assertTrue(e instanceof SyntaxError);
}
