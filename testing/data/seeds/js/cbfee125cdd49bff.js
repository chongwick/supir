"use strict";

class Test {
  m() {
    super.length = 10;
  }
}

var array = [];
Test.prototype.m.call(array);
assertEquals(10, array.length);
