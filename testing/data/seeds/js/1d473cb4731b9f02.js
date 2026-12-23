var findLast = 'local findLast';
var findLastIndex = 'local findLastIndex';

var array = [];

with (array) {
  assertEquals('local findLast', findLast);
  assertEquals('local findLastIndex', findLastIndex);
}
