function testLoopStackCheckPreservesMaps(o1, o2, n) {
  let v1 = +o1.x;
  for (let i = 0; i < n; i++) {
    o2.x = i;
  }
  __native_TurbofanStaticAssert(v1 == o1.x);
}

function testFreshAllocationStoreMapPreservesMaps(o1, o2, sink) {
  let v1 = +o1.x;
  let box = {z: 42};
  sink[0] = box;
  o2.x = 99;
  __native_TurbofanStaticAssert(v1 == o1.x);
}

let o1 = {x: 5};
o1.x++;
let o2 = {x: 1, y: 2};
o2.x++;
let sink = [null];
sink[0] = {};  // Make {sink} non-COW.

__native_PrepareFunctionForOptimization(testLoopStackCheckPreservesMaps);
testLoopStackCheckPreservesMaps(o1, o2, 3);
testLoopStackCheckPreservesMaps(o1, o2, 3);
__native_OptimizeFunctionOnNextCall(testLoopStackCheckPreservesMaps);
testLoopStackCheckPreservesMaps(o1, o2, 3);

__native_PrepareFunctionForOptimization(testFreshAllocationStoreMapPreservesMaps);
testFreshAllocationStoreMapPreservesMaps(o1, o2, sink);
testFreshAllocationStoreMapPreservesMaps(o1, o2, sink);
__native_OptimizeFunctionOnNextCall(testFreshAllocationStoreMapPreservesMaps);
testFreshAllocationStoreMapPreservesMaps(o1, o2, sink);
