const r = Realm.create();
const options = new Proxy({}, {
  get: function(target, prop) {
    if (prop === 'type') {
      // Disposing the realm during ReadSource should trigger the
      // "Invalid realm index" check in Realm.eval.
      Realm.dispose(r);
      return 'string';
    }
  }
});

assertThrows(() => Realm.eval(r, '1+1', options), Error, 'Invalid realm index');
