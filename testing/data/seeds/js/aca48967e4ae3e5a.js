const init_ta = new Int8Array(10);
init_ta[0] = 1;

const global_obj = Object.create(init_ta);

function foo() {
  return Object.getPrototypeOf(global_obj)[0];
}
__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo());

__native_BlockAt('MaglevGraphBuilding', 5000);
__native_OptimizeMaglevOnNextCall(foo, 'concurrent');
assertEquals(1, foo());

__native_WaitUntilBlocked('MaglevGraphBuilding', 5000);

const ta = new Int8Array(1024);
Object.setPrototypeOf(global_obj, ta);
foo();

// Start building the Maglev graph - now global_obj.__proto__ == ta, so that's
// what the graph builder sees.
__native_Resume('MaglevGraphBuilding');
__native_WaitForBackgroundOptimization();

assertEquals(0, foo());
assertMaglevved(foo);
