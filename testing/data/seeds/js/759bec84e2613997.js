var value = 1;
value &&= class {};

assert.sameValue(value.name, "value", "value");
