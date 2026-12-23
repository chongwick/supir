const options = {
  get create_own_microtask_queue() {
    throw 'bonk!';
  }
};

this.Realm.create(options);
