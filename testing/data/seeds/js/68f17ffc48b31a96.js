function clone(src) {
  return { ...src };
}

function inobjectDoubles() {
  "use strict";
  this.p0 = -6400510997704731;
}

// Check that unboxed double is not treated as tagged
assertEquals({ p0: -6400510997704731 }, clone(new inobjectDoubles()));
