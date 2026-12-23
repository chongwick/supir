let fr = new FinalizationRegistry(function () {});
(function register() {
  fr.register({}, "holdings", Symbol('unregisterToken'));
})();
// The unregister token should be dead, trigger its collection.
gc();
