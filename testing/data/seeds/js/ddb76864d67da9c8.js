Realm.createAllowCrossRealmAccess();
Realm.detachGlobal(1);
function f() {
  Temporal.Instant;
}
Realm.eval(1, f + " f()");
