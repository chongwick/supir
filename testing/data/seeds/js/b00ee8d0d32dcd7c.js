const proto = {
  next() {
    const x = this.x;
    const done = !x;
    // After this load x is known to be an object, so `done` is known to be
    // false when the loop branches on it.
    x.a;
    return {done, value: 42};
  },
};

const iter1 = {__proto__: proto, x: 1};
iter1.x = {a: 1};
const iter2 = {__proto__: proto, x: {a: 2}};
let toggle = false;

const iterable = {
  [Symbol.iterator]() {
    toggle = !toggle;
    return toggle ? iter1 : iter2;
  },
};

function first(it) {
  for (const v of it) {
    return v;
  }
  return 0;
}

__native_PrepareFunctionForOptimization(first);
__native_PrepareFunctionForOptimization(proto.next);
assertEquals(42, first(iterable));
assertEquals(42, first(iterable));
__native_OptimizeMaglevOnNextCall(first);
assertEquals(42, first(iterable));
