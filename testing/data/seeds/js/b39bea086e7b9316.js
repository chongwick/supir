var thrown = new Test262Error();
var caught;
function Parent() {
  throw thrown;
}

class Child extends Parent {
  constructor() {
    try {
      super();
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
  new Child();
} catch (_) {}

assert.sameValue(caught, thrown);
