let regexp = new RegExp("a+".repeat(100) + "x");
let match = "a".repeat(100) + "x";
let subject = match.repeat(3);

// First for the irregexp interpreter:
assertArrayEquals([match], regexp.exec(subject));
// Now for native irregexp:
assertArrayEquals([match], regexp.exec(subject));

// Now the same again with String.replace and a replacement function to
// exercise the RegExpGlobalExecRunner.
regexp = new RegExp(regexp.source, "g");
assertEquals("", subject.replace(regexp, function () { return ""; }));
assertEquals("", subject.replace(regexp, function () { return ""; }));

// Now the same again with String.replace and a replacement string to
// exercise the global irregexp execution mode.
regexp = new RegExp(regexp.source, "g");
assertEquals("", subject.replace(regexp, ""));
assertEquals("", subject.replace(regexp, ""));

// If an explicit backtrack limit is larger than the default, then we should
// take the default limit.
regexp = __native_NewRegExpWithBacktrackLimit(regexp.source, "", 1000000000)
assertArrayEquals([match], regexp.exec(subject));
assertArrayEquals([match], regexp.exec(subject));

// If the experimental engine can't handle a regexp with an explicit backtrack
// limit, we should abort and return null on excessive backtracking.
regexp = __native_NewRegExpWithBacktrackLimit(regexp.source + "(?=a)", "", 100)
assertEquals(null, regexp.exec(subject));
assertEquals(null, regexp.exec(subject));
