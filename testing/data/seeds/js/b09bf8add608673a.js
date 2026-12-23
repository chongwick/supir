class MyTrap {
  constructor(p, r) {}
}
const handler = {
  get: MyTrap
};
const proxy = new Proxy({a: 1}, handler);
function test(p) {
  return p.a;
}

__native_PrepareFunctionForOptimization(test);
assertThrows(() => test(proxy), TypeError);
assertThrows(() => test(proxy), TypeError);
