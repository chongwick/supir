var y = { \u0066or: x } = { for: 42 };

assert.sameValue(x, 42, 'property exists');
assert.sameValue(y['for'], 42, 'assignment successful');
