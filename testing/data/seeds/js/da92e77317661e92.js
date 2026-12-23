const arr = [11, 22, 33];

function my_at() {
  for (let i = 0; i < 5; i++);
  return Array.prototype.at;
}

function a_index() {
  return 1;
}

function foo(a) {
  a[0];
  return my_at().call(a, a_index());
}

__native_PrepareFunctionForOptimization(my_at);
__native_PrepareFunctionForOptimization(a_index);
__native_PrepareFunctionForOptimization(foo);
assertEquals(22, foo(arr));
assertEquals(22, foo(arr));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(22, foo(arr));
assertOptimized(foo);
