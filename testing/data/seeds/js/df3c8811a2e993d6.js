var a = 'a'.repeat(32);
var b = 'b'.repeat(__native_StringMaxLength() / 32 + 1);

function replace1() {
  a.replace(/./g, b);
}

assertThrows(replace1, RangeError);


var a = 'a'.repeat(Math.sqrt(__native_StringMaxLength()) + 1);

function replace2() {
  a.replace(/a/g, a);
}

assertThrows(replace2, RangeError);
