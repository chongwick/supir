"use strict";

var observed = false;

var object = { get toString() { observed = true; } };
Object.defineProperty(object, "ro", { value: 1 });

try {
  object.ro = 2;  // TypeError caused by trying to write to read-only.
} catch (e) {
  e.message;  // Forces formatting of the message object.
}

assertFalse(observed);
