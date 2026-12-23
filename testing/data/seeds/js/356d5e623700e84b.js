var fn;

(fn) = function() {};

verifyProperty(fn, "name", {
  value: "", writable: false, enumerable: false, configurable: true
});
