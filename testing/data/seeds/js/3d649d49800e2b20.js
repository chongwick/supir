[].values().extra = 1;
Object.prototype.values = Array.prototype.values;

let g = (function* () {})();

function side_effect() {}
__native_NeverOptimizeFunction(side_effect);

function get_undef() { return undefined; }
__native_PrepareFunctionForOptimization(get_undef);
__native_DisableEagerInlining(get_undef);

let do_load = true;
function r(it) {
  if (do_load) {
    side_effect();
    it.a;
    return g.next();
  }
}
__native_PrepareFunctionForOptimization(r);
__native_DisableEagerInlining(r);

function helper(x) {
  x.p;
  return r(x.values());
}
__native_PrepareFunctionForOptimization(helper);

function foo() {
  return helper(get_undef());
}
__native_PrepareFunctionForOptimization(foo);

r({ a: 42 });
do_load = false;
for (let i = 0; i < 20; i++) helper({});
try { foo(); } catch {}

__native_OptimizeMaglevOnNextCall(foo);
try { foo(); } catch {}
