if (!(" ") !== false) {
  throw new Test262Error('#1: !(" ") === false. Actual: ' + (!(" ")));	
}

// CHECK#2
if (!("Nonempty String") !== false) {
  throw new Test262Error('#2: !("Nonempty String") === false. Actual: ' + (!("Nonempty String")));	
}
