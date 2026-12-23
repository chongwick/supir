function test(e, f, v) {
  assertEquals(e, f(v));
  assertEquals(e, f(v));
  assertEquals(e, f(v));
}

function foo(t) {
  for (var x in t) {
    for (var i = 0; i < 2; i++) {
      __native_OptimizeOsr();
      __native_PrepareFunctionForOptimization(foo);
    }
  }
  return 5;
}
__native_PrepareFunctionForOptimization(foo);

test(5, foo, {x:20});

function bar(t) {
  var sum = 0;
  for (var x in t) {
    for (var i = 0; i < 2; i++) {
      __native_OptimizeOsr();
      sum += t[x];
      __native_PrepareFunctionForOptimization(bar);
    }
  }
  return sum;
}
__native_PrepareFunctionForOptimization(bar);

test(62, bar, {x:20,y:11});
