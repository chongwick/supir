const kLargerThanFixedArrayMaxLength = 200_000_000;
var x = new Int8Array(kLargerThanFixedArrayMaxLength);
try {
  var y = x.sort((a, b) => b - a);
} catch (e) {
  // Throwing is okay, crashing is not.
  assertInstanceof(e, TypeError);
  assertMatches(
      /not supported for huge TypedArrays/, e.message, 'Error message');
}
