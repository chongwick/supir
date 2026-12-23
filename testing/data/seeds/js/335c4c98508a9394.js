(function testConcatRevokedProxyToArrayInPrototype() {
  "use strict";
  var handler = {
    get(_, name) {
      if (name === Symbol.isConcatSpreadable) {
        p.revoke();
      }
      return target[name];
    }
  }

  var p = Proxy.revocable([], handler);
  var target = { __proto__: p.proxy };
  assertThrows(function() { [].concat(target); }, TypeError);
})();
