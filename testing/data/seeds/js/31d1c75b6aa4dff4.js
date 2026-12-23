function foo(o) {
  return o.foo1;
};
__native_PrepareFunctionForOptimization(foo);
function getter() {
  return this.x + this.z + foo2(this);
}

function foo2(o) {
  return o.a;
}

var o1 = {z: 0, x: 1};
var o2 = {z: 0, a: 1.5, x: 1};
var o3 = {z: 0, a: 1.5};
Object.defineProperty(o1, 'foo1', {get: getter});
Object.defineProperty(o2, 'foo1', {get: getter});

foo(o1);
foo(o1);
foo(o2);
__native_ClearFunctionFeedback(foo2);
foo2(o2);
foo2(o2);
foo2(o3);
__native_OptimizeFunctionOnNextCall(foo);
foo(o1);
