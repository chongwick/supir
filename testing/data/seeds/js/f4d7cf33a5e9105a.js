const fns = [];
const objs = [];
for (let i = 0; i < 20; i++) {
  const f = function() {};
  delete f.length;
  fns.push(f);
  const o = Object.create(Function.prototype);
  o.a = 1;
  delete o.a;
  objs.push(o);
}
assertFalse(__native_HasFastProperties(fns[0]));
assertFalse(__native_HasFastProperties(objs[0]));
for (let i = 1; i < fns.length; i++) {
  assertTrue(__native_HaveSameMap(fns[0], fns[i]));
  assertTrue(__native_HaveSameMap(objs[0], objs[i]));
}
