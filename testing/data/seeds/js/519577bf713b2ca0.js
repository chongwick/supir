if (eval("{}") !== undefined) {
  throw new Test262Error('#1: eval("{}") === undefined. Actual: ' + (eval("{}")));
}
