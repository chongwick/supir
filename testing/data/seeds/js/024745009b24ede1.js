var result = eval('{length: 3000}{}');

// Reuse this value for items with empty completions
var expected = 3000;

assert.sameValue(result, expected);
