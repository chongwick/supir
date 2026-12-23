Array.prototype.__proto__ = null;
// pop has custom call generator, so we need some beefier function.
assertEquals([1, 2, 3], [1, 2, 3].slice());
