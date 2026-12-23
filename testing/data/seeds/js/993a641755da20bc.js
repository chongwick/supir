function id(f) { return f; }

function foo(a) {
  var r = /\0/;
  for (var i = 0; i < 10; i++) {
    if (a) __native_OptimizeOsr();
    __native_PrepareFunctionForOptimization(foo);
  }
  return r;
}
__native_PrepareFunctionForOptimization(foo);

function bar(a) {
  for (var i = 0; i < 10; i++) {
    if (a) __native_OptimizeOsr();
    __native_PrepareFunctionForOptimization(bar);
    var r = /\0/;
  }
  return r;
}
__native_PrepareFunctionForOptimization(bar);

function baz(a) {
  for (var i = 0; i < 10; i++) {
    if (a) __native_OptimizeOsr();
    __native_PrepareFunctionForOptimization(baz);
  }
  return /\0/;
}
__native_PrepareFunctionForOptimization(baz);

function qux(a) {
  for (var i = 0; i < 10; i++) {
    if (i > 5 && a) {
      __native_OptimizeOsr();
      __native_PrepareFunctionForOptimization(qux);
    } else {
      var r = /\0/;
    }
  }
  return r;
}
__native_PrepareFunctionForOptimization(qux);

function test(f) {
  // Test the reference equality of regex's created in OSR'd function.
  var x = f(false);
  __native_PrepareFunctionForOptimization(f);
  assertEquals(x, f(true));
  __native_PrepareFunctionForOptimization(f);
  assertEquals(x, f(true));
  __native_PrepareFunctionForOptimization(f);
  assertEquals(x, f(true));
}

test(foo);
test(bar);
test(baz);
test(qux);
