assertThrows(
    () => Array.prototype.sort.call({length: 2 ** 31, 0: 1}), RangeError);
assertThrows(
    () => Array.prototype.toSorted.call({length: 2 ** 31, 0: 1}), RangeError);
