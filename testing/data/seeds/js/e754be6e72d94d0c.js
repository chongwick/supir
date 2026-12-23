var C = class {
  default() { return 42; }
}

var obj = new C();

assert.sameValue(obj['default'](), 42, 'property exists');
