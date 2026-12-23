var using, of = [[9], [8], [7]], result = [];
for (using of of [0, 1, 2]) {
  // ^^^^^    ^^^^^^^^^^^^
  // |        |
  // |        interpreted as element access `of[2]`
  // |
  // interpreted as identifier named `using`

  result.push(using);
}

assert.sameValue(result.length, 1);
assert.sameValue(result[0], 7);
