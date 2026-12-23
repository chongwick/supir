async function async_peel(n) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertPeeled();
    s += i;
  }
  return s;
}
__native_PrepareFunctionForOptimization(async_peel);

// Same, but with an await BEFORE the loop (richards-wasm awaits module setup,
// then runs the synchronous hot loop). The await splits the function across two
// resumption segments; the loop lives entirely in the second one.
async function async_await_before_loop(n) {
  await Promise.resolve();
  let s = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertPeeled();
    s += i;
  }
  return s;
}
__native_PrepareFunctionForOptimization(async_await_before_loop);

// A non-resumable inner loop nested in a RESUMABLE outer loop (await in the
// outer body). Only the innermost loop is a peel candidate; the resume edge for
// the outer await targets the block after the await, never the inner loop. The
// outer loop must not peel; the inner loop must.
async function async_resumable_outer(n, m) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertNotPeeled();
    for (let j = 0; j < m; j++) {
      __native_AssertPeeled();
      s += j;
    }
    await Promise.resolve();
  }
  return s;
}
__native_PrepareFunctionForOptimization(async_resumable_outer);

// function* (sync generator) with a yield outside the peelable inner loop.
function* gen_peel(n) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertPeeled();
    s += i;
  }
  yield s;
}
__native_PrepareFunctionForOptimization(gen_peel);

// OSR inside an async function's loop — the exact tier-up path of richards-wasm
// (the long-running loop OSRs mid-call). No marker dependency on OSR vs
// full-function: the loop must peel either way.
async function async_osr(n) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    __native_OptimizeOsr();
    __native_AssertPeeled();
    s += i;
  }
  return s;
}
__native_PrepareFunctionForOptimization(async_osr);

// MUST NOT PEEL: await inside the loop makes the loop itself resumable, so it is
// never recorded as a peel candidate. The %AssertNotPeeled() marker fails the
// compile if it ever is. This must compile and run correctly (no whole-graph
// fallout from the peeler running on the rest of the graph).
async function async_await_in_loop(n) {
  let s = 0;
  for (let i = 0; i < n; i++) {
    __native_AssertNotPeeled();
    s += i;
    await Promise.resolve();
  }
  return s;
}
__native_PrepareFunctionForOptimization(async_await_in_loop);

assertPromiseResult((async () => {
  // async_peel
  assertEquals(45, await async_peel(10));
  assertEquals(45, await async_peel(10));
  __native_OptimizeFunctionOnNextCall(async_peel);
  assertEquals(0, await async_peel(0));
  assertEquals(0, await async_peel(1));
  assertEquals(45, await async_peel(10));
  assertEquals(4950, await async_peel(100));
  assertOptimized(async_peel);

  // async_await_before_loop
  assertEquals(45, await async_await_before_loop(10));
  assertEquals(45, await async_await_before_loop(10));
  __native_OptimizeFunctionOnNextCall(async_await_before_loop);
  assertEquals(0, await async_await_before_loop(0));
  assertEquals(45, await async_await_before_loop(10));
  assertEquals(4950, await async_await_before_loop(100));
  assertOptimized(async_await_before_loop);

  // async_resumable_outer
  assertEquals(30, await async_resumable_outer(3, 5));  // 3 * (0+1+2+3+4).
  assertEquals(30, await async_resumable_outer(3, 5));
  __native_OptimizeFunctionOnNextCall(async_resumable_outer);
  assertEquals(0, await async_resumable_outer(0, 5));
  assertEquals(0, await async_resumable_outer(3, 0));
  assertEquals(30, await async_resumable_outer(3, 5));
  assertOptimized(async_resumable_outer);

  // async_await_in_loop (must not peel; correctness only)
  assertEquals(45, await async_await_in_loop(10));
  assertEquals(45, await async_await_in_loop(10));
  __native_OptimizeFunctionOnNextCall(async_await_in_loop);
  assertEquals(0, await async_await_in_loop(0));
  assertEquals(4950, await async_await_in_loop(100));
})());

// gen_peel (synchronous generator).
assertEquals(45, gen_peel(10).next().value);
assertEquals(45, gen_peel(10).next().value);
__native_OptimizeFunctionOnNextCall(gen_peel);
assertEquals(0, gen_peel(0).next().value);
assertEquals(0, gen_peel(1).next().value);
assertEquals(45, gen_peel(10).next().value);
assertEquals(4950, gen_peel(100).next().value);
assertOptimized(gen_peel);

// async_osr.
assertPromiseResult((async () => {
  assertEquals(190, await async_osr(20));
})());
