var nonExtensible;
try {
  Object.preventExtensions(this);
  nonExtensible = !Object.isExtensible(this);
} catch (e) {
  nonExtensible = false;
}

// Run test if global object is non-extensible.
if (nonExtensible) {
  assert.throws(TypeError, function() {
    (0,eval)("var unlikelyVariableName;");
  });
}
