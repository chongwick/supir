"use strict"
function f() {
  for (x in {a:0});
}

assertThrows(f);
