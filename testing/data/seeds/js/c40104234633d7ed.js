function barrier() {}
__native_NeverOptimizeFunction(barrier);

const items = [{}];
items.extra = true;
const holder = {x: 0, y: 0, items};
const carrier = {via: holder};

function trigger(arg, skip) {
  outer: while (true) {
    let keep_outer_loop = 0;
    while (true) {
      const token = barrier();
      const p = {first: null, data: 0, link: 0};
      p.link = p;
      if (!skip) {
        if (token | 0) continue outer;
        p.first = trigger.bind(null, p, 1);
        p.data = p;
        barrier();
        p.link.data = carrier;
        p.data.via.items[0] = null;
        p.first = null;
        p.data = 0;
      }
      p.data = {result: 1};
      p.link.data = arg;
      {
        let slot;
        if (false) () => slot;
        slot = p.data;
        barrier();
        p.data = slot;
        slot = p.data;
        p.data = p.link = 0;
        p.transition = 0;
        barrier();
        const r = slot.result;
        if (arg) return r;
      }
      while (skip) {}
    }
  }
}

const good = {result: 1};
good.result = 0;

__native_PrepareFunctionForOptimization(trigger);
trigger(good, false);
trigger(good, true);
__native_OptimizeFunctionOnNextCall(trigger);
assertEquals(0, trigger(good, true));
assertEquals(undefined, trigger({other: 42}, true));

// Unescaped allocation flowing into an unreachable TypeGuard[Type::None()]
// (via polymorphic CompareMaps loading JSArray.length at the same offset as
// an object field holding a fresh allocation): must escape the allocation
// rather than replacing the Type::None() TypeGuard or leaving an unescaped
// Allocate reachable.
(function testUnreachableNoneTypeGuard() {
  function readLength(v) {
    return v.length === null;
  }
  __native_PrepareFunctionForOptimization(readLength);
  assertFalse(readLength([1]));
  assertFalse(readLength({a: {z: 1}, length: 0}));

  function test() {
    const o = {a: {z: 1}, length: 0};
    return readLength(o);
  }
  __native_PrepareFunctionForOptimization(test);
  assertFalse(test());
  assertFalse(test());
  __native_OptimizeFunctionOnNextCall(test);
  assertFalse(test());
})();
