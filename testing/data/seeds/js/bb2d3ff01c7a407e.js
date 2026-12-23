var o = {v:1};
var deopt = false;

Object.defineProperty(o, "x", {
  get: function() { return this.v; },
  set: function(v) {
    this.v = v;
    if (deopt) {
      __native_DeoptimizeFunction(foo);
    }
  }
});

function foo(o) {
  var x = "x";
  return o[x]++;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo(o));
assertEquals(2, foo(o));
__native_OptimizeFunctionOnNextCall(foo);
deopt = true;
assertEquals(3, foo(o));
