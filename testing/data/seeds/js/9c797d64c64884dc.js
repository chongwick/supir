RegExp.prototype[Symbol.match] = null;
'ab'.matchAll(/./);  // Must not throw.
