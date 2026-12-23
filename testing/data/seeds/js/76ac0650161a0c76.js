const origThen = Promise.prototype.then;
delete Promise.prototype.then;

// Own property gives the resolution a stable leaf map that map inference can
// rely on (the bare promise map is not stable enough for the reduction).
function tag(p) { p.tag = 1; return p; }

// Observe a promise's settled state without its (deleted) "then".
function settled(p) {
  return new Promise((resolve) => {
    origThen.call(
        p, (v) => resolve({status: "fulfilled", selfEq: v === p}),
        (e) => resolve({status: "rejected", error: e}));
  });
}

(async () => {
  const box = {r: null};
  const dummy = tag(Promise.resolve(1));
  async function foo() {
    await 0;
    const r = box.r;
    r.tag;  // Establish fresh map knowledge for the resolution.
    return r;
  }

  // Warm up and optimize with a non-self resolution (a plain fulfillment).
  __native_PrepareFunctionForOptimization(foo);
  box.r = dummy;
  for (let i = 0; i < 10; i++) await foo();
  __native_OptimizeFunctionOnNextCall(foo);
  await foo();
  assertOptimized(foo);

  // Self-resolution: foo resolves its own promise (same tagged map) with
  // itself. The cycle check must reject rather than fulfill it with itself.
  const p = foo();
  tag(p);
  box.r = p;
  const r = await settled(p);
  assertEquals("rejected", r.status);
  assertInstanceof(r.error, TypeError);
  assertOptimized(foo);
})();
