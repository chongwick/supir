var x = null;
// Use the the top-level lexical scope for 'length' to provide compatibility with browsers
// where length and name are properties of WindowProxy
let length;

var counter = 0;

for ([...{ 0: x, length }] of [[undefined]]) {
  assert.sameValue(x, undefined);
  assert.sameValue(length, 1);
  counter += 1;
}

assert.sameValue(counter, 1);
