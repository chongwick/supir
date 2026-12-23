var af = ({x = 1}) => x;

assert.sameValue(typeof af, "function");
assert.sameValue(af({}), 1);
assert.sameValue(af({x: 2}), 2);
