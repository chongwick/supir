function runTest() {
  if (!__native_IsMaglevEnabled() || !__native_IsSparkplugEnabled()) return;

  // Positive control: inlining a stable callee allows the caller's SFI to be
  // promoted to kEarlyMaglev, so a second realm sharing the SFI tiers up early.
  const srcStable = `
    function sCallee(o) { return o.x + 1; }
    function sCaller(o) { return sCallee(o) + 1; }
  `;
  const rStable1 = Realm.createAllowCrossRealmAccess();
  const rStable2 = Realm.createAllowCrossRealmAccess();
  Realm.eval(rStable1, srcStable);
  Realm.eval(rStable2, srcStable);

  const sc1 = Realm.global(rStable1).sCallee;
  let limit = 10000;
  while (!__native_ActiveTierIsMaglev(sc1) && --limit > 0) sc1({x: 1});
  assertTrue(__native_ActiveTierIsMaglev(sc1));

  const sd1 = Realm.global(rStable1).sCaller;
  limit = 10000;
  while (!__native_ActiveTierIsMaglev(sd1) && --limit > 0) sd1({x: 1});
  assertTrue(__native_ActiveTierIsMaglev(sd1));

  const sc2 = Realm.global(rStable2).sCallee;
  sc2({x: 1});
  const sd2 = Realm.global(rStable2).sCaller;
  for (let i = 0; i < 60; i++) sd2({x: 1});
  assertTrue(__native_ActiveTierIsMaglev(sd2));

  // Regression case: inlining a callee that once deoptimized must prevent the
  // caller's SFI from being promoted to kEarlyMaglev across realms.
  const srcDeopt = `
    function callee(o) { return o.x + 1; }
    function caller(o) { return callee(o) + 1; }
  `;
  const rDeopt1 = Realm.createAllowCrossRealmAccess();
  const rDeopt2 = Realm.createAllowCrossRealmAccess();
  Realm.eval(rDeopt1, srcDeopt);
  Realm.eval(rDeopt2, srcDeopt);

  const c1 = Realm.global(rDeopt1).callee;
  limit = 10000;
  while (!__native_ActiveTierIsMaglev(c1) && --limit > 0) c1({x: 1});
  assertTrue(__native_ActiveTierIsMaglev(c1));
  c1({y: 1, x: 1.5});
  assertFalse(__native_ActiveTierIsMaglev(c1));

  const d1 = Realm.global(rDeopt1).caller;
  limit = 10000;
  while (!__native_ActiveTierIsMaglev(d1) && --limit > 0) d1({x: 1});
  assertTrue(__native_ActiveTierIsMaglev(d1));

  const c2 = Realm.global(rDeopt2).callee;
  c2({x: 1});
  const d2 = Realm.global(rDeopt2).caller;
  for (let i = 0; i < 60; i++) d2({x: 1});
  assertFalse(__native_ActiveTierIsMaglev(d2));
}
__native_NeverOptimizeFunction(runTest);
runTest();
