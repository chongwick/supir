var g = Realm.global(Realm.create());
assertThrows(()=>g.toString());
