let mem = new WebAssembly.Memory({initial: 1});
try {
  mem.grow(49151);
} catch (e) {
  // This can fail on 32-bit systems if we cannot make such a big reservation.
  if (!(e instanceof RangeError)) throw e;
}
