var C = class {
  static static = "test262";
}

verifyProperty(C, "static", {
  value: "test262",
  enumerable: true,
  writable: true,
  configurable: true
});
