var base = null;

assert.throws(TypeError, function() {
  delete base[0];
});
