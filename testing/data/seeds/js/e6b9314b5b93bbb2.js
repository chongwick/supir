Error.prepareStackTrace = () => createExternalizableString('abc');

const realm = Realm.create();
const DetachedFinalizationRegistry = Realm.eval(realm, 'FinalizationRegistry');
Realm.dispose(realm);

const registry = new DetachedFinalizationRegistry(() => {
  throw new Error('cleanup error');
});

(() => {
  registry.register({});
})();

(async () => {
  await gc();
})();
