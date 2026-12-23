var a = 'a'.repeat(32);
var b = 'b'.repeat(__native_StringMaxLength() / 32 + 1);

function replace() {
  a.replace(/a/g, function() { return b });
}

assertThrows(replace, RangeError);
