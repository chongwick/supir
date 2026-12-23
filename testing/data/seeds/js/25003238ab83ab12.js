assertThrows(() => new RegExp("asdf", "l"), SyntaxError)
assertThrows(() => new RegExp("123|xyz", "l"), SyntaxError)
assertThrows(() => new RegExp("((a*)*)*", "yls"), SyntaxError)
assertThrows(() => new RegExp("((a*)*)*\1", "l"), SyntaxError)

// RegExps shouldn't have a 'linear' property.
assertFalse(RegExp.prototype.hasOwnProperty('linear'));
assertFalse(/123/.hasOwnProperty('linear'));

// Redefined .linear shouldn't reflect in flags without
// --enable-experimental-regexp-engine.
{
  let re = /./;
  Object.defineProperty(re, "linear", { get: function() { return true; } });
  assertEquals("", re.flags);
}
