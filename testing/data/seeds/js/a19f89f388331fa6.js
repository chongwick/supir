for (let i = 0; i < 50000; i++) {
  const result = [0].map(() => undefined)[0];
  var other = result;
  const test = (result === SharedArrayBuffer);
  assertFalse(test);
}
