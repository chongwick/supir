function mkClosure(continuation) {
  return function(value) {
    if (continuation == 'g') return this.g(value);
    if (continuation == 'h') return this.h(value);
    return value.value;
  }
}

var object = {};
object.f = mkClosure('g');
object.g = mkClosure('h');
object.h = mkClosure('x');

__native_PrepareFunctionForOptimization(object.f);
assertSame(1, object.f({value:1}));
assertSame(2, object.f({value:2}));
__native_OptimizeFunctionOnNextCall(object.f);
assertSame(3, object.f({value:3}));
assertSame(undefined, object.f({}));
