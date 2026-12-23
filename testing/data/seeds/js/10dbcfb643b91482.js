let code = "globalThis.keepAlive = () => { 'use strict'; return eval('1'); }; globalThis.keepAlive();";
Realm.eval(Realm.current(), code);
for (let i = 0; i < 10; i++) gc({type: 'major'});
Realm.eval(Realm.current(), code);
