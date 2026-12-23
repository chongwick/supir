__native_SerializeDeserializeNow();

const xs = [0, 1, 2];
var o = { a: 0, b: 1, c: 2 };

__native_SerializeDeserializeNow();

const p = new Promise((resolve, reject) => { resolve("Promise"); });
p.then((msg) => console.log(msg));

__native_SerializeDeserializeNow();
