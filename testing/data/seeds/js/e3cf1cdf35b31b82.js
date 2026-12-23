let regexp = __native_NewRegExpWithBacktrackLimit(".+".repeat(100) + "x", "", 5000);
let subject = "a".repeat(100) + "x" + "a".repeat(99);
let result = ["a".repeat(100) + "x"];

assertArrayEquals(result, regexp.exec(subject));
assertArrayEquals(result, regexp.exec(subject));
