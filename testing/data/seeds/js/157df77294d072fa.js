var thrown = new Test262Error();
var thrower = function() {
  throw thrown;
};
var caught;
class C extends Object {
  constructor() {
    try {
      super(thrower());
    } catch (err) {
      caught = err;
    }
  }
}

// When the "construct" invocation completes and the "this" value is
// uninitialized, the specification dictates that a ReferenceError must be
// thrown. That behavior is tested elsewhere, so the error is ignored (if it is
// produced at all).
try {
  new C();
} catch (_) {}

assert.sameValue(caught, thrown);
