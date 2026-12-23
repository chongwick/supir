Proxy.prototype = Object.prototype;

let logs = [];

class Z extends Proxy {
  constructor() {
    super({}, {
      set() {
        logs.push("set");
        return true;
      },
      defineProperty() {
        logs.push("defineProperty");
        return true;
      }
    })
  }
  a = 1;
}

new Z();
assertEquals(["defineProperty"], logs);

logs = [];
new Z();
assertEquals(["defineProperty"], logs);
