function cascade(x, neg) {
  const c = (+(x === 1)) | neg;
  if (x === 1) {
    return 42;
  } else {
    const q = c / 2;
    if (x === 2) return q + 10;
    if (x === 3) return q + 20;
    return 0;
  }
}

function trigger(obj, nextX, bad) {
  let x = 1;
  let sum = 0;
  do {
    obj.loop = 0;
    let neg = 0;
    for (let j = 0; j < 2; j++) {
      if (j * j + j === 5) {
        obj.loop = bad;
        neg = -2;
      }
    }
    sum += cascade(x, neg);
    x = nextX;
  } while (obj.loop !== 0);
  return sum;
}

__native_PrepareFunctionForOptimization(cascade);
__native_PrepareFunctionForOptimization(trigger);

cascade(1, 0);
cascade(2, -2);
cascade(3, 0);
cascade(4, 0);

const obj = { loop: 0 };
assertEquals(42, trigger(obj, 2, 0));

__native_OptimizeFunctionOnNextCall(trigger);
assertEquals(42, trigger(obj, 2, 0));
