function testForOf() {
  let proto = Object.create(Array.prototype);
  proto[1] = 'element';

  let arr = [1, , 3];
  Object.setPrototypeOf(arr, proto);

  let results = [];
  let resultsIx = 0;
  for (var i of arr) {
    results[resultsIx++] = i;
  }
  return results;
}

assertEquals([1, 'element', 3], testForOf());
