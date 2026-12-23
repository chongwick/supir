let custom_then_called = false;

function foo(p) {
  custom_then_called = false;
  p.finally(x => x);
  return custom_then_called;
}

class MyPromise extends Promise {
  then(onFulfilled, onRejected) {
    custom_then_called = true;
    return super.then(onFulfilled, onRejected);
  }
}

const a = MyPromise.resolve(1);

__native_PrepareFunctionForOptimization(foo);
assertTrue(foo(a));
assertTrue(foo(a));
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(a));
