const homeProtoTarget = {foo: 'from-home-proto'};
const thisTarget = {foo: 'from-this'};
const handler = {
  get(t, k, r) {
    return Reflect.get(t, k, r);
  }
};

// Two proxies constructed identically, hence sharing a map: this is what let
// the (bogus) receiver map check on `this` pass in the miscompiled fast path.
const homeProto = new Proxy(homeProtoTarget, handler);
const thisProxy = new Proxy(thisTarget, handler);
assertTrue(__native_HaveSameMap(homeProto, thisProxy));

const home = {
  __proto__: homeProto,
  getFoo() {
    return super.foo;
  },
};

function run() {
  return home.getFoo.call(thisProxy);
}

__native_PrepareFunctionForOptimization(handler.get);
__native_PrepareFunctionForOptimization(home.getFoo);
__native_PrepareFunctionForOptimization(run);
assertEquals('from-home-proto', run());
assertEquals('from-home-proto', run());
__native_OptimizeFunctionOnNextCall(home.getFoo);
run();
__native_OptimizeFunctionOnNextCall(run);
assertEquals('from-home-proto', run());
