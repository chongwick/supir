var n = 'outside';
var probeBefore = function() { return n; };
var probeInside;

// This test intentionally elides parameter expressions because their presence
// triggers the creation of an additional LexicalEnvironment dedicated to the
// function body (see sec-functiondeclarationinstantiation)
var func = function n() {
  let n = 'inside';
  probeInside = function() { return n; };
};

func();

assert.sameValue(probeBefore(), 'outside');
assert.sameValue(probeInside(), 'inside');
