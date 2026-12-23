const state = {ctor_ran: 0};

function C(a) {
  this.a = a;
  state.ctor_ran++;
}

let eph = (function() {
  function Eph() {
    this.k = 1;
  }
  return new Eph();
})();

function outer(obj, a, do_construct) {
  if (!do_construct) return obj.k;
  return new C(a);
}

__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(outer);
assertEquals(1, outer(eph, 0, false));
assertEquals(1, outer(eph, 0, false));
assertEquals(10, outer(null, 10, true).a);
assertEquals(20, outer(null, 20, true).a);

// Clear the initial map of C before compiling outer to force FastNewObject.
C.prototype = {};

__native_OptimizeFunctionOnNextCall(outer);
assertEquals(1, outer(eph, 0, false));

eph = null;
__native_SetAllocationTimeout(1, 1, false);
const before = state.ctor_ran;
const res = outer(null, 99, true);
__native_SetAllocationTimeout(-1, 0, true);
assertEquals(before + 1, state.ctor_ran);
assertEquals(99, res.a);
