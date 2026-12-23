function f() {
  return/* Counts as non-line-terminating whitespace */1;
};

// According to ECMA-262, this comment should be parsed as a
// line terminator making g() return undefined.
function g() {
  return/* Counts as line-terminator whitespace.
          */2;
};

function h() {
  return// Comment doesn't include line-terminator at end.
      3;
};


assertEquals(1, f());
assertEquals(undefined, g());
assertEquals(undefined, h());
