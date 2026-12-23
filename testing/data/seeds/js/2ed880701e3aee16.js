const before = performance.now();
let called = false;
requestAnimationFrame(timestamp => {
  called = true;
  const after = performance.now();
  assertEquals('number', typeof timestamp);
  assertTrue(before < timestamp && timestamp < after);
});
setTimeout(() => assertTrue(called));
