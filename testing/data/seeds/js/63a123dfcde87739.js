function test(re, expectMatch, expectNoMatch = []) {
  for (const match of expectMatch) {
    assertTrue(re.test(match), `${re}.test(${match})`);
  }
  for (const noMatch of expectNoMatch) {
    assertFalse(re.test(noMatch), `${re}.test(${noMatch})`);
  }
}

// Test SkipUntilMatchInAlternativeWithFewChars
test(
    /[ab]bbbc|[de]eeef/, ['abbbcccc', 'bbbbcccc', 'deeeffff', 'eeeeffff'],
    ['aeeef', 'beeef', 'dbbbc', 'ebbbc']);
