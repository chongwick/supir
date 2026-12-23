try {
  new BigInt64Array(__native_MaxSmi());
} catch(e) {
  assertInstanceof(e, RangeError);
}
