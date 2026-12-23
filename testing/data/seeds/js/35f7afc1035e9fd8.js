var result = eval('{length: 3000}() => { return 42; };');

// Reuse this value for items with empty completions
var expected = 3000;
