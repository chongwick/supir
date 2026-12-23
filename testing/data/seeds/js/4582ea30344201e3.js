var a = "a".repeat(__native_StringMaxLength() / 10);
var b = [];
for (var i = 0; i < 11; i++) b.push(a);

function join() {
  b.join();
}

assertThrows(join, RangeError);
