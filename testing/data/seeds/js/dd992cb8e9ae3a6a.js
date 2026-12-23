function bar(x) { delete x.bla; x.bla = 23 }

function foo() {
  let obj = {bla: 0};
  Object.defineProperty(obj, 'bla', {writable: false});
  bar(obj);
  return obj.bla;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(23, foo());
assertEquals(23, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(23, foo());
