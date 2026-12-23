function foobl() {}
assertTrue(typeof this.foobl == "function");
assertTrue(Object.getOwnPropertyDescriptor(this, "foobl").writable);

Object.defineProperty(this, "foobl", {value: 1, writable: false});
assertSame(1, this.foobl);
assertFalse(Object.getOwnPropertyDescriptor(this, "foobl").writable);

// This has to run in global scope, so cannot use assertThrows...
try {
  eval("function foobl() {}");  // Should throw.
  assertUnreachable();
} catch (e) {
  assertInstanceof(e, TypeError);
}
assertSame(1, this.foobl);
