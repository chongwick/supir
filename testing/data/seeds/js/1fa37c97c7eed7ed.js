const inner = new Array(1e6).fill(1);
const outer = new Array(300).fill(inner);
assertThrows(() => outer.flat(), RangeError);
