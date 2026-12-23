class C {
  m() {
    return super.stack;
  }
  mKeyed(k) {
    return super[k];
  }
}
Object.setPrototypeOf(C.prototype, Error());

// Api getters without signature checks (like Error.prototype.stack) convert
// undefined/null receiver to global_proxy (returning undefined) without
// throwing.
assertEquals(undefined, new C().m.call(undefined));
assertEquals(undefined, new C().mKeyed.call(undefined, 'stack'));
