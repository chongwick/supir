function baz(obj, store) {
  if (store === true) obj[0] = 1;
}
function bar(store) {
  baz(Object.prototype, store);
};
__native_PrepareFunctionForOptimization(bar);
bar(false);
bar(false);
__native_OptimizeFunctionOnNextCall(bar);
bar(true);

function foo() {
  [].push();
};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
