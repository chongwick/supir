assertThrows(
  // Should throw a syntax error, but not crash.
  "({ __proto__: null, __proto__: 1 })",
  SyntaxError
);
