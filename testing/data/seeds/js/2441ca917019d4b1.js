function add(x, y) {
  return x + y;
}

__native_PrepareFunctionForOptimization(add);
assertEquals(0, add(0, 0));
assertEquals(0, add(0, 0));
__native_OptimizeFunctionOnNextCall(add);
assertEquals(-0, add(-0, -0));


function testsin() {
  assertEquals(-0, Math.sin(-0));
}

__native_PrepareFunctionForOptimization(testsin);
testsin();
testsin();
__native_OptimizeFunctionOnNextCall(testsin);
testsin();


function testfloor() {
  assertEquals(-0, Math.floor(-0));
}

__native_PrepareFunctionForOptimization(testfloor);
testfloor();
testfloor();
__native_OptimizeFunctionOnNextCall(testfloor);
testfloor();


var double_one = Math.cos(0);

function add(a, b) {
  return a + b;
}

__native_PrepareFunctionForOptimization(add);
assertEquals(1, 1/add(double_one, 0));
assertEquals(1, 1/add(0, double_one));
__native_OptimizeFunctionOnNextCall(add);
assertEquals(1/(-0 + -0), 1/add(-0, -0));
