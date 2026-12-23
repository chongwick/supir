function foo() {
  let x = 0;
  var y = 0x4e000000;
  for (let i = 0; i < 250; i++) {
    if (i == 100) {
      x = y;
    }
    delete ArrayBuffer[x];
    x | 0;
  }

  return x;
}

assertEquals(1308622848, foo());
