var C = class {
  \u0065num() { return 42; }
}

var obj = new C();

assert.sameValue(obj['enum'](), 42, 'property exists');
