var getterCalled = false;

function DummyError() { }

// The "prototype" property for constructor functions is a non-configurable data-property,
// therefore we need to use a non-constructor function to install the getter.
Object.defineProperty(Function.prototype, "prototype", {
  get: function() {
    assert.sameValue(getterCalled, false, "'prototype' getter called once");
    getterCalled = true;
    throw new DummyError();
  }
});

assert.throws(DummyError, function() {
  [] instanceof Function.prototype;
});
