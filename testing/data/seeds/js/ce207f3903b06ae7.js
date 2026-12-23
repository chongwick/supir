function assertAsync(b, s) {
  if (!b) {
    __native_AbortJS(" FAILED!")
  }
}

var handler = {
  get: function(target, name) {
    if (name === 'then') {
      return (val) => Promise.prototype.then.call(target, val);
    }
  }
};

var target = new Promise(r => r(42));
var p = new Proxy(target, handler);
Promise.resolve(p).then((val) => assertAsync(val === 42));
