var C = class {
  \u0066inally() { return 42; }
}

var obj = new C();

assert.sameValue(obj['finally'](), 42, 'property exists');
