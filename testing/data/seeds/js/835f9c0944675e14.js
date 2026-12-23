function set(o, ext_key) {
  o[ext_key] = "bar";
}
function get(o, ext_key) {
  o[ext_key];
}

__native_PrepareFunctionForOptimization(set);
__native_OptimizeFunctionOnNextCall(set);
__native_PrepareFunctionForOptimization(get);
__native_OptimizeFunctionOnNextCall(get);

(function test() {
  let ext_key = createExternalizableString('AAAAAAAAAAAAAAAAAAAAAA');
  try {
    externalizeString(ext_key);
  } catch {
  }

  set({a:1}, ext_key);
  set({b:2}, ext_key);
  set({c:3}, ext_key);
  set({d:4}, ext_key);
  set({e:5}, ext_key);
  set({f:6}, ext_key);

  get({a:1}, ext_key);
  get({b:2}, ext_key);
  get({c:3}, ext_key);
  get({d:4}, ext_key);
  get({e:5}, ext_key);
  get({f:6}, ext_key);
})();
