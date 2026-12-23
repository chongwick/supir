async function chain(p) {
  return p.then(v => v + 1).then(v => v * 2, undefined).then(42).then(
      v => v, e => -e);
}
__native_PrepareFunctionForOptimization(chain);

(async () => {
  assertEquals(8, await chain(Promise.resolve(3)));
  assertEquals(8, await chain(Promise.resolve(3)));
  __native_OptimizeFunctionOnNextCall(chain);
  assertEquals(8, await chain(Promise.resolve(3)));
  assertEquals(12, await chain(Promise.resolve(5)));

  // Rejection flows through the untouched second reaction.
  async function rejecting(p) {
    return p.then(v => v + 1, e => 1000 + e);
  }
  __native_PrepareFunctionForOptimization(rejecting);
  assertEquals(1007, await rejecting(Promise.reject(7)));
  __native_OptimizeFunctionOnNextCall(rejecting);
  assertEquals(1007, await rejecting(Promise.reject(7)));
  assertEquals(4, await rejecting(Promise.resolve(3)));

  // Subclassed promise receiver deopts safely and stays correct.
  class MyPromise extends Promise {}
  async function sub(p) {
    return p.then(v => v + 1);
  }
  __native_PrepareFunctionForOptimization(sub);
  assertEquals(2, await sub(Promise.resolve(1)));
  __native_OptimizeFunctionOnNextCall(sub);
  assertEquals(2, await sub(Promise.resolve(1)));
  assertEquals(3, await sub(MyPromise.resolve(2)));

  // A promise whose map transitioned away from the initial map (added own
  // property) but keeps the initial Promise.prototype still reduces.
  async function expando(p) {
    return p.then(v => v + 1);
  }
  __native_PrepareFunctionForOptimization(expando);
  function taggedPromise(v) {
    let p = Promise.resolve(v);
    p.extra = 1;
    return p;
  }
  assertEquals(11, await expando(taggedPromise(10)));
  __native_OptimizeFunctionOnNextCall(expando);
  assertEquals(21, await expando(taggedPromise(20)));
})();
