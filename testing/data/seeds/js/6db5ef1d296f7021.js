const re = /$/;

// The runtime path (Runtime::kRegExpExec).
assertEquals(["a"], "a".split(re));
assertEquals("", RegExp.input);

// Runtime / compilation to generated code.
assertEquals(["a"], "a".split(re));
assertEquals("", RegExp.input);

// Generated code.
assertEquals(["a"], "a".split(re));
assertEquals("", RegExp.input);

// Once again just because we can.
assertEquals(["a"], "a".split(re));
assertEquals("", RegExp.input);
