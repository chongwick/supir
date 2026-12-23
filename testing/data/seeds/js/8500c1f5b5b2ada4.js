function fn(a) {
  Object.defineProperty(arguments, "0", {configurable: false, enumerable: false, writable: false});

  // Postcondition: Arguments mapping is removed.
  a = 2;

  verifyProperty(arguments, "0", {
    value: 1,
    writable: false,
    enumerable: false,
    configurable: false,
  });
}
fn(1);
