var base = undefined;

assert.throws(TypeError, function() {
  delete base.prop;
});
