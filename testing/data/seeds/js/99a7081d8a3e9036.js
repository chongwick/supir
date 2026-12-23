assert.throws(SyntaxError, function() {
  (0, eval)("for(;false;)");
});
