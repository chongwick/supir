const never = new Promise(() => {});

function tiersUp(f, isTier) {
  for (let i = 0; i < 5000; i++) {
    f();
    if (isTier(f)) return true;
  }
  return false;
}
__native_NeverOptimizeFunction(tiersUp);

(function TiersUpOnSuspend() {
  if (!__native_IsSparkplugEnabled() || !__native_IsMaglevEnabled()) return;
  async function f() {
    await never;
  }
  __native_CompileBaseline(f);
  assertTrue(__native_ActiveTierIsSparkplug(f));
  assertTrue(tiersUp(f, f => __native_ActiveTierIsMaglev(f)));
  if (!__native_IsTurbofanEnabled()) return;
  assertTrue(tiersUp(f, f => __native_ActiveTierIsTurbofan(f)));
})();

// Deeply recursive functions that haven't returned yet should also charge the
// interrupt budget on entry so inner calls tier up.
(function TiersUpOnRecursion() {
  if (!__native_IsSparkplugEnabled() || !__native_IsMaglevEnabled()) return;
  let reached_maglev = false;
  let reached_turbofan = false;
  function rec(n) {
    if (n === 0) return 0;
    if (__native_ActiveTierIsMaglev(rec)) reached_maglev = true;
    if (__native_ActiveTierIsTurbofan(rec)) reached_turbofan = true;
    return rec(n - 1) + 1;
  }
  __native_CompileBaseline(rec);
  assertTrue(__native_ActiveTierIsSparkplug(rec));
  rec(1500);
  assertTrue(reached_maglev);
  if (!__native_IsTurbofanEnabled()) return;
  assertTrue(reached_turbofan);
})();
