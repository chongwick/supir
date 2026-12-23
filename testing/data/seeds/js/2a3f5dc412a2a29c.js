if (!(undefined) !== true) {
  throw new Test262Error('#1: !(undefined) === true. Actual: ' + (!(undefined)));
}

// CHECK#2
if (!(void 0) !== true) {
  throw new Test262Error('#2: !(undefined) === true. Actual: ' + (!(undefined)));
}

// CHECK#3
if (!(eval("var x")) !== true) {
  throw new Test262Error('#3: !(eval("var x")) === true. Actual: ' + (!(eval("var x"))));
}
