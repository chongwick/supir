let a = [];
for (let i = 0; i < 10000; i++) {
  a.push(new Array(10));
}
gc();
gc();
