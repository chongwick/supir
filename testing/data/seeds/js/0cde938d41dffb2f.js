var o1 = {};
var o2 = {};

function foo(x) {
  return x.bar;
}

Object.defineProperty(o1, 'bar', {value: 200});
foo(o1);
foo(o1);

function f(b) {
  var o = o2;
  if (b) {
    return foo(o);
  }
};
__native_PrepareFunctionForOptimization(f);
f(false);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(undefined, f(false));
Object.defineProperty(o2, 'bar', {value: 100});
assertEquals(100, f(true));
