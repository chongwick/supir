const r = Realm.create(undefined, {create_own_microtask_queue: true});

for (let i = 0; i < 5; i++) {
  gc();
}

Realm.eval(r, `
  Promise.resolve().then(() => {});
`);
