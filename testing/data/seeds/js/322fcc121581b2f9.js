const keepParentMap = {};
keepParentMap.a = 1;

function makeHolder() {
  const o = {};
  o.a = 1;
  o.b = 2;
  const h = {};
  h.x = o;
  return h;
}
__native_NeverOptimizeFunction(makeHolder);

const other = {y: 0, x: 0};

function getSecondKey() {
  const h = makeHolder();
  const o = h.x;
  let first = true;
  for (const key in o) {
    if (first) {
      first = false;
      h.x = o;
      other.x = 1;
      other.y = h.x.a;
      __native_MajorGCForCompilerTesting();
      continue;
    }
    return key;
  }
}

__native_PrepareFunctionForOptimization(getSecondKey);
assertEquals('b', getSecondKey());
assertEquals('b', getSecondKey());
__native_OptimizeMaglevOnNextCall(getSecondKey);
assertEquals('b', getSecondKey());
if (!isTurboFanned(getSecondKey)) assertMaglevved(getSecondKey);
