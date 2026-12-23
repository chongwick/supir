const state = {ctor_ran: 0};

function C(val) {
  this[0] = val;
  state.ctor_ran++;
}
C.prototype.x = 42;
const c0 = new C(1);

function NT() {}
NT.prototype = {};

function mk(...args) {
  return Reflect.construct(C, args, NT);
}

function outer(val) {
  return [c0.x, mk(val)];
}

__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(mk);
__native_PrepareFunctionForOptimization(outer);
assertEquals(10, outer(10)[1][0]);
assertEquals(20, outer(20)[1][0]);
__native_OptimizeFunctionOnNextCall(outer);
assertEquals(30, outer(30)[1][0]);

NT.prototype = new Proxy({}, {});
const before = state.ctor_ran;
const res = outer(77)[1];
assertEquals(before + 1, state.ctor_ran);
assertEquals(77, res[0]);
