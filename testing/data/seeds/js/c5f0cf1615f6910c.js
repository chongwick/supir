{
  const realm = Realm.createAllowCrossRealmAccess();
  const foo = Realm.eval(realm, "function foo() {return globalThis.foo}; foo");
  assertSame(foo(), foo);
}

{
  const realm = Realm.createAllowCrossRealmAccess();
  const foo = Realm.eval(realm, "function foo() {return globalThis.foo}; foo");
  assertSame(foo(), foo);
  Realm.detachGlobal(realm);
}
