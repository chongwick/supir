assert.throws(ReferenceError, function() {
  delete unresolvable.x;
});
