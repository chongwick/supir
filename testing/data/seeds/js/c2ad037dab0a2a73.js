function target() {};

var proxy = new Proxy(target, {
  get() {
    // Reset the initial map of the target.
    target.prototype = 123;
  }});

new proxy();
