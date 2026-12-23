var obj = Object.create(Object.create({blu: 42}));
obj.bla = 1;

function bar(o) {
  return o.blu;
}

function baz(o) {
  return o.bla;
}

function foo(o) {
  baz(o);
  __native_TurbofanStaticAssert(bar(o) == 42);
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(baz);
__native_PrepareFunctionForOptimization(foo);
bar({});
bar({bla: 1});
bar({blu: 1});
bar({blo: 1});
foo(obj);
__native_OptimizeFunctionOnNextCall(foo);
foo(obj);
