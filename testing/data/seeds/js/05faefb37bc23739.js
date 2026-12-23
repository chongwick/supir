var value = 1;
value &&= () => {};

assert.sameValue(value.name, "value", "value");
