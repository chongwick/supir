assert.throws(SyntaxError, function() {
  eval("for(;false;)");
});
