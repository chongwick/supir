var a = [];
function func() {
  return a.push(0x40000000) > 60;
}

assertFalse(func());
assertFalse(func());
assertFalse(func());
