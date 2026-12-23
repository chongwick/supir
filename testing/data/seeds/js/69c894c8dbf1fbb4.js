Object.defineProperty(Object.prototype, 'foo', {
  get: function() {
    return 123;
  }
});

function bar(o) {
  o.foo += 42;
  o.foo++;
};
__native_PrepareFunctionForOptimization(bar);
var baz = {};
bar(baz);
bar(baz);
__native_OptimizeFunctionOnNextCall(bar);
bar(baz);
