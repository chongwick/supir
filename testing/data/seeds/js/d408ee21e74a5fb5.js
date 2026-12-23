globalThis.cell = 1;
const state = {arm: false, ctor_ran: 0};

function C(a) {
  this.a = a;
  state.ctor_ran++;
}

function mk(...args) {
  return Reflect.construct(C, args, Proxy);
}

function outer(a) {
  return [globalThis.cell, mk(a)];
}

Object.defineProperty(Proxy, 'prototype', {
  configurable: true,
  get() {
    if (state.arm) {
      state.arm = false;
      globalThis.cell = 2;
    }
    return undefined;
  },
});

__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(mk);
__native_PrepareFunctionForOptimization(outer);
assertEquals(1, outer(1)[1].a);
assertEquals(2, outer(2)[1].a);
__native_OptimizeFunctionOnNextCall(outer);
assertEquals(3, outer(3)[1].a);

state.arm = true;
const before = state.ctor_ran;
const res = outer(7)[1];
assertEquals(before + 1, state.ctor_ran);
assertEquals(7, res.a);
