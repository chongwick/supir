function branch(b) {
  let r = 1;
  if (b) {
    r += 10;
  }
  return r + 2;
}

function isPositive(x) {
  return x > 0;
}

function notBoolean(x) {
  const r = isPositive(x);
  const b = !r;
  return branch(b);
}

__native_PrepareFunctionForOptimization(isPositive);
__native_PrepareFunctionForOptimization(branch);
__native_PrepareFunctionForOptimization(notBoolean);
assertEquals(3, notBoolean(1));
assertEquals(13, notBoolean(-1));
__native_OptimizeMaglevOnNextCall(notBoolean);
assertEquals(3, notBoolean(1));
assertEquals(13, notBoolean(-1));

function getValue(box) {
  return box.v;
}

function notAny(box) {
  const r = getValue(box);
  const b = !r;
  return branch(b);
}

const box1 = {v: 1};
box1.v = 'a';
const box2 = {v: 0};

__native_PrepareFunctionForOptimization(getValue);
__native_PrepareFunctionForOptimization(notAny);
assertEquals(3, notAny(box1));
assertEquals(13, notAny(box2));
__native_OptimizeMaglevOnNextCall(notAny);
assertEquals(3, notAny(box1));
assertEquals(13, notAny(box2));
