verifyProperty(async x => {}, "name", {
  value: "", writable: false, enumerable: false, configurable: true
});

verifyProperty(async () => {}, "name", {
  value: "", writable: false, enumerable: false, configurable: true
});
