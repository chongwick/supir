var realm = Realm.create();

this.__proto__ = new Proxy({}, {
  getPrototypeOf() { assertUnreachable() },
  get() { assertUnreachable() }
});

var other_type_error = Realm.eval(realm, "TypeError");
assertThrows(() => Realm.eval(realm, "Realm.global(0).foo"), other_type_error);
