function MyObj() {
  this.x = 17;
}

function test(cond, n) {
  let o = new MyObj();
  o.x = 19;
  let i = 0;
  switch (cond) {
    case 1:
      o.x = 23;
      break;
    case 2:
      o.x = 27;
      break;
  }
  while (i < n) {
    let o_back = new MyObj();
    o.x = o_back;
    i++;
  }
  return o.x;
}

__native_PrepareFunctionForOptimization(MyObj);
__native_PrepareFunctionForOptimization(test);
test(1, 1);
test(2, 1);
__native_OptimizeFunctionOnNextCall(test);
test(1, 1);
