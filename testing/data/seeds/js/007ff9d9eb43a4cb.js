var result = eval('{length: 3000}() => 1, 42;');

// Reuse this value for items with empty completions
var expected = 3000;
