function testcase() {
  verifyProperty(arguments, "length", {
    writable: true,
    enumerable: false,
    configurable: true,
  });
}
testcase();
