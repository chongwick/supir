var o = function() {};
function f() {
  var lit = { __proto__: o  };
  o instanceof RegExp;
}
f();
