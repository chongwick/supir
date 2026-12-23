var value = 1;
value &&= function() {};

assert.sameValue(value.name, "value", "value");
