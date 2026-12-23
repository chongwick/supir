Realm.createAllowCrossRealmAccess();

function f() {
  Temporal.Instant;
}
let f_1 = Realm.eval(1, f + " f");
Realm.navigateSameOrigin(1);
Realm.eval(1, f + " f()");
f_1();
