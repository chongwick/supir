var getterCalled = false;

// The "prototype" property for constructor functions is a non-configurable data-property,
// therefore we need to use a non-constructor function to install the getter.
Object.defineProperty(Function.prototype, "prototype", {
  get: function() {
    assert.sameValue(getterCalled, false, "'prototype' getter called once");
    getterCalled = true;
    return Array.prototype;
  }
});

var result = [] instanceof Function.prototype;

assert(result, "[] should be instance of Function.prototype");
assert(getterCalled, "'prototype' getter called");
