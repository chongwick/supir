function Point(x, y) {
  this.x = x;
  this.y = y;
}

function leaf(obj) {
  return obj.foo.bar;
}

function test() {
  let elided = new Point(42, 43);
  let res = leaf({ foo: { bar: 1 } });
  return elided.x + res;
}

__native_PrepareFunctionForOptimization(Point);
__native_PrepareFunctionForOptimization(leaf);
__native_PrepareFunctionForOptimization(test);
for (let i = 0; i < 2000; i++) {
  test();
}
__native_OptimizeMaglevOnNextCall(test);
test();
