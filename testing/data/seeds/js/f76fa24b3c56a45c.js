"use strict";

function foo() {
  for  (var i = 0; i < 10000; i++) {
    try {
      for (var j = 0; j < 2; j++) {
      }
      throw 1;
    } catch(e) {
      if (typeof a == "number") return a && isNaN(b);
    }
  }
}

foo();
