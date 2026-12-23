{
  const realm = Realm.createAllowCrossRealmAccess();
  const foo = Realm.eval(realm, "function foo() { return globalThis.foo }; foo");

  __native_PrepareFunctionForOptimization(foo);
  assertSame(foo(), foo);
  __native_OptimizeFunctionOnNextCall(foo);
  assertSame(foo(), foo);
}

// detachGlobal, old map
{
  const realm = Realm.createAllowCrossRealmAccess();
  const foo = Realm.eval(realm, "function foo() { return globalThis.foo }; foo");

  __native_PrepareFunctionForOptimization(foo);
  assertSame(foo(), foo);
  Realm.detachGlobal(realm);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo);
}

// navigate, old map
{
  const realm = Realm.createAllowCrossRealmAccess();
  const foo = Realm.eval(realm, "function foo() { return globalThis.foo }; foo");

  __native_PrepareFunctionForOptimization(foo);
  assertSame(foo(), foo);
  Realm.navigate(realm);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo);
}

// detachGlobal, new map
{
  const realm = Realm.createAllowCrossRealmAccess();
  const foo = Realm.eval(realm, "function foo() { return globalThis.foo }; foo");

  assertSame(foo(), foo);
  Realm.detachGlobal(realm);
  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo);
}

// navigate, new map
{
  const realm = Realm.createAllowCrossRealmAccess();
  const foo = Realm.eval(realm, "function foo() { return globalThis.foo }; foo");

  assertSame(foo(), foo);
  Realm.navigate(realm);
  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo);
}

// detachGlobal, old and new map
{
  const realm = Realm.createAllowCrossRealmAccess();
  const foo = Realm.eval(realm, "function foo() { return globalThis.foo }; foo");

  __native_PrepareFunctionForOptimization(foo);
  assertSame(foo(), foo);
  Realm.detachGlobal(realm);
  assertThrows(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo);
}

// navigate, old and new map
{
  const realm = Realm.createAllowCrossRealmAccess();
  const foo = Realm.eval(realm, "function foo() { return globalThis.foo }; foo");

  __native_PrepareFunctionForOptimization(foo);
  assertSame(foo(), foo);
  Realm.navigate(realm);
  assertThrows(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo);
}
