([].keys()).x = 1;

// Its map has a Smi field at the same offset as
// JSArrayIterator::iterated_object_.
let g_obj = {a: 1};

function getReceiver() {}
__native_PrepareFunctionForOptimization(getReceiver);
__native_DisableEagerInlining(getReceiver);

function sideEffect() {}
__native_NeverOptimizeFunction(sideEffect);

class Base {}
class Derived extends Base {
  constructor(o) {
    // When `o` is the inlined iterator allocation, this load is folded to
    // `iterated_object_` (undefined) and gives the undefined constant an empty
    // type.
    o.a;
    // Initializing the in-object property `p` of the inlined allocation with
    // undefined aborts.
    super();
    this.p = 1;
  }
}
__native_PrepareFunctionForOptimization(Derived);
__native_DisableEagerInlining(Derived);

let run_foo = true;
function foo(mode) {
  if (!run_foo) return;
  let r = getReceiver();
  if (mode) r = g_obj;
  g_obj = r;
  let iter = Array.prototype.keys.call(r);
  sideEffect();
  new Derived(mode ? r : iter);
}
__native_PrepareFunctionForOptimization(foo);

function main() {
  return foo(0);
}
__native_PrepareFunctionForOptimization(main);

foo(1);
run_foo = false;
main();
__native_OptimizeMaglevOnNextCall(main);
main();
assertMaglevved(main);
