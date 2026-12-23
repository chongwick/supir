var AsyncFunction = getWellKnownIntrinsicObject('%AsyncFunction%');
assert.sameValue(Object.getPrototypeOf(async () => {}), AsyncFunction.prototype);
