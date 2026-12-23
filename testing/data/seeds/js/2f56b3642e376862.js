let x;
var caught;

// The `assert.throws` helper function would interfere with the semantics under
// test.
try {
  (0,eval)('var x;');
} catch (err) {
  caught = err;
}

assert.notSameValue(caught, undefined);
assert.sameValue(caught.constructor, SyntaxError);
