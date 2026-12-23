delete Array.prototype[Symbol.iterator];

var C = class {
  static *method([x, y, z]) {}
};

assert.throws(TypeError, function() {
  C.method([1, 2, 3]);
});
