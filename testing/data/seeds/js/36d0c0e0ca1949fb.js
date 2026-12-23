(function() {
  function foo() {
    var a = {y: 0};
    a.y = 1;
    return a;
  }

  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
  gc();
  assertOptimized(foo);
})();

(function() {
  function hot(o) {
    return o.x + o.y;
  }
  function mapPlus(a, y) {
    var f = (x => hot({x, y}));
    __native_EnsureFeedbackVectorForFunction(f);
    return a.map(f);
  }

  __native_EnsureFeedbackVectorForFunction(mapPlus);
  __native_PrepareFunctionForOptimization(hot);
  var a = [1, 2, 3];
  print(mapPlus(a, 1));
  print(mapPlus(a, 2));
  __native_OptimizeFunctionOnNextCall(hot);
  print(mapPlus(a, 3));
  gc();  // BOOOM!
  assertOptimized(hot);
  print(mapPlus(a, 4));
})();

// Verify that we can handle the creation of a new script, where the
// code is cached and the feedback vector has to be re-created.
(function() {
  var sopen = 'function wrapper() {  ';
  var s1 = 'function foo() { return bar(5); } ';
  var s2 = '__native_PrepareFunctionForOptimization(foo); ';
  var s3 = 'foo(); foo(); __native_OptimizeFunctionOnNextCall(foo); foo(); ';
  var sclose = '}  wrapper(); ';
  var s = sopen + s1 + s2 + s3 + sclose;
  function bar(i){return i + 3};
  __native_EnsureFeedbackVectorForFunction(bar);

  for (var i = 0; i < 4; i++) {
    eval(s);
  }
})();
