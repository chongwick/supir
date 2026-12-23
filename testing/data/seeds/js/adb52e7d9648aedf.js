assertEquals(globalThis, this);
assertEquals(this.globalThis, this);
assertEquals(globalThis.globalThis, this);
assertEquals(globalThis.globalThis.globalThis, this);
assertEquals(globalThis.globalThis.globalThis.globalThis, this);

{
  const realm = Realm.create();
  assertEquals(Realm.global(realm), Realm.eval(realm, 'globalThis'));
  assertNotEquals(Realm.global(realm), globalThis);
}

{
  const descriptor = Object.getOwnPropertyDescriptor(
    this,
    'globalThis'
  );
  assertEquals(descriptor.value, this);
  assertEquals(descriptor.writable, true);
  assertEquals(descriptor.enumerable, false);
  assertEquals(descriptor.configurable, true);
}
