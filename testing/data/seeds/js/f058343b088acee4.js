function TestImmutableProtoype() {
  assertThrows(function() {
    Object.setPrototypeOf(Object.prototype, {});
  },
  TypeError,
  'Immutable prototype object \'Object.prototype\' cannot have their prototype set');
}

TestImmutableProtoype();

Object.prototype.foo = {};

TestImmutableProtoype();
