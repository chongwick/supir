function allocate() {
  let arr = [];
  for (let i = 0; i < 10000; i++) {
    arr.push(new Array(100));
  }
}

for (let i = 0; i < 10; i++) {
  allocate();
  gc();
}

// Wait for the release task to run.
let start = Date.now();
while (Date.now() - start < 1500) {}
