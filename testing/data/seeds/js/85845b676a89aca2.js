var C = class {
  #x = (0, eval)('() => new.target;');
}

assert.throws(SyntaxError, function() {
  new C().x();
});
