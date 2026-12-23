function test() {
    let obj = { x: 12, y: 23 };
    let sum = 0;
    for (let i = 0; i < 100; i++) {
      let a = obj.x;
      let b = obj.y;
      let c;
      if (i < 33) c = obj.x;
      else if (i < 66) c = obj.y;
      else c = -1;
      obj.x = a + 1;
      obj.y = b + 2;
      if (i === 56) {
        obj.x = Infinity;
        delete obj.y;;
      }
      sum += (a | 0) + (b | 0) + (c | 0);
    }
    return sum;
  }

__native_PrepareFunctionForOptimization(test);
test();
test();
__native_OptimizeMaglevOnNextCall(test);
assertEquals(test(), 10361);
