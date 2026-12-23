(function testIllegalSpreadAsSingleArrowParameter() {
  assertThrows("(...[42]) => 42)", SyntaxError)  // will core dump, if not fixed
})();
