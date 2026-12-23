var p = {};
var _ = {__proto__: p};
_ = null;
console.log(p.constructor.name);
a = { ...p};
p.asdf = 22;
a.asdfasdf = 22;
