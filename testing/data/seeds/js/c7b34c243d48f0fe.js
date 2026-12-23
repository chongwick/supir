for (let i = 0; i < 5; i++) {
  const src = { maxByteLength: 1073741825 };
  const dst = { maxByteLength: 2754, ...src, maxByteLength: i };
  assertEquals(i, dst.maxByteLength);
}
