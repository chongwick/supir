function testObjectWithNullProto(object) {
  assertNull(Object.getPrototypeOf(object));

  // The __proto__ getter is not accessible.
  assertEquals(undefined, object.__proto__);

  // The __proto__ setter is not accessible. Setting __proto__ will create a
  // normal property called __proto__ and not change the prototype.
  object.__proto__ = {};
  assertNull(Object.getPrototypeOf(object));

  // Object.setPrototypeOf can still be used for really setting the prototype.
  const proto1 = {};
  Object.setPrototypeOf(object, proto1);

  // Now the accessors are accessible again.
  assertEquals(proto1, object.__proto__);

  const proto2 = {};
  object.__proto__ = proto2;
  assertEquals(proto2, object.__proto__);
}

(function TestObjectCreatedWithObjectCreate() {
  testObjectWithNullProto(Object.create(null));
})();

(function TestProtoSetToNullAfterCreation() {
  let object_with_null_proto = {};
  object_with_null_proto.__proto__ = null;
  testObjectWithNullProto(Object.create(null));
})();
