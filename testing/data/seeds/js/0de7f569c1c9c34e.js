function Foo(x) {
  this.x = x;
}

var f = new Foo(1.25);
var g = new Foo(2.25);

function add(a, b) {
  var name = "x";
  return a[name] + b[name];
};
__native_PrepareFunctionForOptimization(add);
assertEquals(3.5, add(f, g));
assertEquals(3.5, add(g, f));
__native_OptimizeFunctionOnNextCall(add);
assertEquals(3.5, add(f, g));
assertEquals(3.5, add(g, f));
