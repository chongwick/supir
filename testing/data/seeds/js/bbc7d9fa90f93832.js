(function() {
  const a = [];
  const foo = (x, y) => a.push(x, y);
  __native_PrepareFunctionForOptimization(foo);
  foo(1, 2);
  foo(3, 4);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(5, 6.6);
  assertEquals([1, 2, 3, 4, 5, 6.6], a);
})();
(function() {
  const a = [];
  const foo = (x, y) => a.push(x, y);
  __native_PrepareFunctionForOptimization(foo);
  foo(1, 2);
  foo(3, 4);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(5.5, 6.6);
  assertEquals([1, 2, 3, 4, 5.5, 6.6], a);
})();

// Test elements transition from SMI to OBJECT.
(function() {
  const a = [];
  const foo = (x, y) => a.push(x, y);
  __native_PrepareFunctionForOptimization(foo);
  foo(1, 2);
  foo(3, 4);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(5, '6');
  assertEquals([1, 2, 3, 4, 5, '6'], a);
})();
(function() {
  const a = [];
  const foo = (x, y) => a.push(x, y);
  __native_PrepareFunctionForOptimization(foo);
  foo(1, 2);
  foo(3, 4);
  __native_OptimizeFunctionOnNextCall(foo);
  foo('5', '6');
  assertEquals([1, 2, 3, 4, '5', '6'], a);
})();

// Test elements transition from DOUBLE to OBJECT.
(function() {
  const a = [0.5];
  const foo = (x, y) => a.push(x, y);
  __native_PrepareFunctionForOptimization(foo);
  foo(1, 2);
  foo(3, 4);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(5, '6');
  assertEquals([0.5, 1, 2, 3, 4, 5, '6'], a);
})();
(function() {
  const a = [0.5];
  const foo = (x, y) => a.push(x, y);
  __native_PrepareFunctionForOptimization(foo);
  foo(1, 2);
  foo(3, 4);
  __native_OptimizeFunctionOnNextCall(foo);
  foo('5', '6');
  assertEquals([0.5, 1, 2, 3, 4, '5', '6'], a);
})();
